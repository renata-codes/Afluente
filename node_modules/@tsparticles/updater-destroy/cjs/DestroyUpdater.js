"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestroyUpdater = void 0;
const engine_1 = require("@tsparticles/engine");
const Destroy_js_1 = require("./Options/Classes/Destroy.js");
const DestroyMode_js_1 = require("./Enums/DestroyMode.js");
const Utils_js_1 = require("./Utils.js");
const defaultDeltaFactor = 1, fpsFactor = 60, minExplodeSpeed = 0.01, maxExplodeProgress = 1;
class DestroyUpdater {
    #container;
    #pluginManager;
    constructor(pluginManager, container) {
        this.#container = container;
        this.#pluginManager = pluginManager;
    }
    init(particle) {
        const container = this.#container, particlesOptions = particle.options, destroyOptions = particlesOptions.destroy;
        if (!destroyOptions) {
            return;
        }
        particle.exploding = undefined;
        particle.splitCount = 0;
        const destroyBoundsOptions = destroyOptions.bounds;
        particle.destroyBounds ??= {};
        const { bottom, left, right, top } = destroyBoundsOptions, { destroyBounds } = particle, canvasSize = container.canvas.size;
        if (bottom) {
            destroyBounds.bottom = ((0, engine_1.getRangeValue)(bottom) * canvasSize.height) / engine_1.percentDenominator;
        }
        if (left) {
            destroyBounds.left = ((0, engine_1.getRangeValue)(left) * canvasSize.width) / engine_1.percentDenominator;
        }
        if (right) {
            destroyBounds.right = ((0, engine_1.getRangeValue)(right) * canvasSize.width) / engine_1.percentDenominator;
        }
        if (top) {
            destroyBounds.top = ((0, engine_1.getRangeValue)(top) * canvasSize.height) / engine_1.percentDenominator;
        }
    }
    isEnabled(particle) {
        const destroyParticle = particle;
        return !destroyParticle.destroyed || !!destroyParticle.exploding;
    }
    loadOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "destroy", Destroy_js_1.Destroy, ...sources);
    }
    particleDestroyed(particle, override) {
        if (override) {
            return;
        }
        const destroyOptions = particle.options.destroy;
        switch (destroyOptions?.mode) {
            case DestroyMode_js_1.DestroyMode.split:
                (0, Utils_js_1.split)(this.#pluginManager, this.#container, particle);
                break;
            case DestroyMode_js_1.DestroyMode.explode: {
                if (particle.exploding) {
                    particle.destroyed = false;
                    break;
                }
                const { explode } = destroyOptions, initialSize = particle.size.value, maxSize = initialSize * explode.maxSizeFactor, opacity = particle.getOpacity();
                particle.exploding = {
                    initialFillOpacity: opacity.fillOpacity,
                    initialSize,
                    initialStrokeOpacity: opacity.strokeOpacity,
                    maxSize,
                    progress: 0,
                    speed: Math.max(explode.speed, minExplodeSpeed),
                };
                particle.fillOpacity = opacity.fillOpacity;
                particle.strokeOpacity = opacity.strokeOpacity;
                particle.destroyed = false;
                break;
            }
            default:
                break;
        }
    }
    update(particle, delta) {
        if (particle.exploding) {
            const explosionState = particle.exploding, deltaFactor = delta.factor || defaultDeltaFactor;
            explosionState.progress = Math.min(maxExplodeProgress, explosionState.progress + (explosionState.speed * deltaFactor) / fpsFactor);
            const progress = explosionState.progress;
            particle.size.value =
                explosionState.initialSize + (explosionState.maxSize - explosionState.initialSize) * progress;
            particle.fillOpacity = explosionState.initialFillOpacity * (maxExplodeProgress - progress);
            particle.strokeOpacity = explosionState.initialStrokeOpacity * (maxExplodeProgress - progress);
            if (progress >= maxExplodeProgress) {
                particle.exploding = undefined;
                particle.destroy(true);
            }
            return;
        }
        if (particle.unbreakableUntil !== undefined && performance.now() >= particle.unbreakableUntil) {
            particle.unbreakable = false;
            particle.unbreakableUntil = undefined;
        }
        const position = particle.getPosition(), bounds = particle.destroyBounds;
        if (!bounds) {
            return;
        }
        if ((bounds.bottom !== undefined && position.y >= bounds.bottom) ||
            (bounds.left !== undefined && position.x <= bounds.left) ||
            (bounds.right !== undefined && position.x >= bounds.right) ||
            (bounds.top !== undefined && position.y <= bounds.top)) {
            particle.destroy();
        }
    }
}
exports.DestroyUpdater = DestroyUpdater;
