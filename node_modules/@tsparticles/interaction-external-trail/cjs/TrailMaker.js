"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailMaker = void 0;
const engine_1 = require("@tsparticles/engine");
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const Trail_js_1 = require("./Options/Classes/Trail.js");
const trailMode = "trail", defaultMin = 0, defaultWeight = 0;
class TrailMaker extends plugin_interactivity_1.ExternalInteractorBase {
    maxDistance = 0;
    #delay;
    #lastPosition;
    #pluginManager;
    constructor(pluginManager, container) {
        super(container);
        this.#pluginManager = pluginManager;
        this.#delay = 0;
    }
    clear() {
    }
    init() {
    }
    interact(interactivityData, delta) {
        const container = this.container;
        if (!container.retina.reduceFactor) {
            return;
        }
        const options = container.actualOptions, trailOptions = options.interactivity?.modes.trail;
        if (!trailOptions) {
            return;
        }
        const optDelay = (trailOptions.delay * engine_1.millisecondsToSeconds) / this.container.retina.reduceFactor;
        if (this.#delay < optDelay) {
            this.#delay += delta.value;
        }
        if (this.#delay < optDelay) {
            return;
        }
        const mousePos = interactivityData.mouse.position, canEmit = !(trailOptions.pauseOnStop &&
            (mousePos === this.#lastPosition ||
                (mousePos?.x === this.#lastPosition?.x && mousePos?.y === this.#lastPosition?.y)));
        if (mousePos) {
            this.#lastPosition = { ...mousePos };
        }
        else {
            this.#lastPosition = undefined;
        }
        if (canEmit && mousePos) {
            let particleOptions = trailOptions.particles;
            const colorCoords = trailOptions.colorCoords;
            if (colorCoords) {
                const { width, height } = container.canvas.size, norm = {
                    x: mousePos.x / width,
                    y: mousePos.y / height,
                }, hasWeights = (comp) => {
                    return !!(comp?.weights?.x ?? comp?.weights?.y);
                }, calculateValue = (comp, originalValue, defaultMax) => {
                    if (!hasWeights(comp)) {
                        return undefined;
                    }
                    const w = comp?.weights, factor = norm.x * (w?.x ?? defaultWeight) + norm.y * (w?.y ?? defaultWeight), rangeSource = comp?.value ?? originalValue, min = (0, engine_1.getRangeMin)(rangeSource ?? defaultMin), max = (0, engine_1.getRangeMax)(rangeSource ?? defaultMax), result = min + factor * (max - min);
                    return Math.min(max, Math.max(min, result));
                }, trailPaintOptions = trailOptions.particles?.paint
                    ? (0, engine_1.itemFromSingleOrMultiple)(trailOptions.particles.paint)
                    : undefined, fillData = trailPaintOptions?.fill, baseHsl = fillData
                    ? (0, engine_1.rangeColorToHsl)(this.#pluginManager, engine_1.AnimatableColor.create(undefined, fillData.color))
                    : undefined, h = calculateValue(colorCoords.h, baseHsl?.h, engine_1.hMax), s = calculateValue(colorCoords.s, baseHsl?.s, engine_1.sMax), l = calculateValue(colorCoords.l, baseHsl?.l, engine_1.lMax);
                if (h !== undefined || s !== undefined || l !== undefined) {
                    particleOptions = (0, engine_1.deepExtend)({}, trailOptions.particles, {
                        paint: {
                            fill: {
                                color: {
                                    value: {
                                        h: h ?? baseHsl?.h,
                                        s: s ?? baseHsl?.s,
                                        l: l ?? baseHsl?.l,
                                    },
                                },
                            },
                        },
                    });
                }
            }
            container.particles.push(trailOptions.quantity, mousePos, particleOptions);
        }
        this.#delay -= optDelay;
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity)?.events;
        return (!!events &&
            ((mouse.clicking && mouse.inside && !!mouse.position && (0, engine_1.isInArray)(trailMode, events.onClick.mode)) ||
                (mouse.inside && !!mouse.position && (0, engine_1.isInArray)(trailMode, events.onHover.mode))));
    }
    loadModeOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "trail", Trail_js_1.Trail, ...sources);
    }
    reset() {
    }
}
exports.TrailMaker = TrailMaker;
