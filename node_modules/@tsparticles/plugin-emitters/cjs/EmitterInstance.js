"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const Emitter_js_1 = require("./Options/Classes/Emitter.js");
const EmitterSize_js_1 = require("./Options/Classes/EmitterSize.js");
const defaultLifeDelay = 0, minLifeCount = 0, defaultSpawnDelay = 0, defaultEmitDelay = 0, defaultLifeCount = -1, defaultColorAnimationFactor = 1, colorFactor = 3.6, defaultStrokeWidth = 1;
function setParticlesOptionsFillColor(particlesOptions, color, opacity, enable) {
    const paint = (particlesOptions.paint ??= new engine_1.Paint());
    paint.fill = {
        color: engine_1.AnimatableColor.create(undefined, { value: color }),
        enable,
        opacity,
    };
}
function setParticlesOptionsStrokeColor(particlesOptions, color, opacity, width) {
    const paint = (particlesOptions.paint ??= new engine_1.Paint());
    paint.stroke = {
        color: engine_1.AnimatableColor.create(undefined, { value: color }),
        opacity,
        width,
    };
}
class EmitterInstance {
    fill;
    name;
    options;
    position;
    size;
    spawnFillColor;
    spawnFillEnabled;
    spawnFillOpacity;
    spawnStrokeColor;
    spawnStrokeOpacity;
    spawnStrokeWidth;
    #container;
    #currentDuration;
    #currentEmitDelay;
    #currentSpawnDelay;
    #duration;
    #emitDelay;
    #firstSpawn;
    #immortal;
    #initialPosition;
    #lifeCount;
    #mutationObserver;
    #particlesOptions;
    #paused;
    #pluginManager;
    #positionOverride = false;
    #removeCallback;
    #resizeObserver;
    #shape;
    #size;
    #spawnDelay;
    #startParticlesAdded;
    constructor(pluginManager, container, removeCallback, options, position) {
        this.#pluginManager = pluginManager;
        this.#container = container;
        this.#removeCallback = removeCallback;
        this.#currentDuration = 0;
        this.#currentEmitDelay = 0;
        this.#currentSpawnDelay = 0;
        this.#initialPosition = position;
        if (options instanceof Emitter_js_1.Emitter) {
            this.options = options;
        }
        else {
            this.options = new Emitter_js_1.Emitter();
            this.options.load(options);
        }
        this.#spawnDelay = container.retina.reduceFactor
            ? ((0, engine_1.getRangeValue)(this.options.life.delay ?? defaultLifeDelay) * engine_1.millisecondsToSeconds) /
                container.retina.reduceFactor
            : Infinity;
        this.position = this.#initialPosition ?? this.#calcPosition();
        this.name = this.options.name;
        this.fill = this.options.fill;
        this.#firstSpawn = !this.options.life.wait;
        this.#startParticlesAdded = false;
        const particlesOptions = (0, engine_1.deepExtend)({}, this.options.particles);
        particlesOptions.move ??= {};
        particlesOptions.move.direction ??= this.options.direction;
        if (this.options.spawn.fill?.color) {
            this.spawnFillColor = (0, engine_1.rangeColorToHsl)(this.#pluginManager, this.options.spawn.fill.color);
        }
        if (this.options.spawn.stroke?.color) {
            this.spawnStrokeColor = (0, engine_1.rangeColorToHsl)(this.#pluginManager, this.options.spawn.stroke.color);
        }
        const spawnFill = this.options.spawn.fill, spawnStroke = this.options.spawn.stroke;
        this.spawnFillOpacity = spawnFill?.opacity === undefined ? engine_1.defaultOpacity : (0, engine_1.getRangeValue)(spawnFill.opacity);
        this.spawnStrokeOpacity = spawnStroke?.opacity === undefined ? engine_1.defaultOpacity : (0, engine_1.getRangeValue)(spawnStroke.opacity);
        this.spawnStrokeWidth = spawnStroke?.width === undefined ? defaultStrokeWidth : (0, engine_1.getRangeValue)(spawnStroke.width);
        this.#paused = !this.options.autoPlay;
        this.#particlesOptions = particlesOptions;
        this.#size = this.#calcSize();
        this.size =
            this.#size.mode === engine_1.PixelMode.percent
                ? {
                    width: (this.#size.width / engine_1.percentDenominator) * this.#container.canvas.size.width,
                    height: (this.#size.height / engine_1.percentDenominator) * this.#container.canvas.size.height,
                }
                : { width: this.#size.width, height: this.#size.height };
        this.#lifeCount = this.options.life.count ?? defaultLifeCount;
        this.#immortal = this.#lifeCount <= minLifeCount;
        if (this.options.domId) {
            const element = (0, engine_1.safeDocument)().getElementById(this.options.domId);
            if (element) {
                this.#mutationObserver = new MutationObserver(() => {
                    this.resize();
                });
                this.#resizeObserver = new ResizeObserver(() => {
                    this.resize();
                });
                this.#mutationObserver.observe(element, {
                    attributes: true,
                    attributeFilter: ["style", "width", "height"],
                });
                this.#resizeObserver.observe(element);
            }
        }
        const shapeOptions = this.options.shape, shapeGenerator = this.#pluginManager.emitterShapeManager?.getShapeGenerator(shapeOptions.type);
        if (shapeGenerator) {
            this.#shape = shapeGenerator.generate(this.#container, this.position, this.size, this.fill, shapeOptions.options);
        }
        this.#container.dispatchEvent("emitterCreated", {
            emitter: this,
        });
        this.play();
    }
    draw(context) {
        if (!this.options.draw || !this.#shape) {
            return;
        }
        const container = this.#container, fillEnabled = this.options.spawn.fill?.enable ?? true;
        context.save();
        context.beginPath();
        if (fillEnabled) {
            context.fillStyle = this.spawnFillColor
                ? (0, engine_1.getStyleFromHsl)(this.spawnFillColor, container.hdr, this.spawnFillOpacity ?? engine_1.defaultOpacity, container.peakNits, container.hdrMode)
                : (0, engine_1.getStyleFromRgb)({ r: 0, g: 0, b: 0 }, container.hdr, engine_1.defaultOpacity, container.peakNits, container.hdrMode);
        }
        if (this.spawnStrokeColor) {
            context.strokeStyle = (0, engine_1.getStyleFromHsl)(this.spawnStrokeColor, container.hdr, this.spawnStrokeOpacity ?? engine_1.defaultOpacity, container.peakNits, container.hdrMode);
            context.lineWidth = this.spawnStrokeWidth ?? defaultStrokeWidth;
        }
        this.#shape.draw?.(context);
        if (fillEnabled) {
            context.fill();
        }
        if (this.spawnStrokeColor) {
            context.stroke();
        }
        context.restore();
    }
    externalPause() {
        this.#paused = true;
        this.pause();
    }
    externalPlay() {
        this.#paused = false;
        this.play();
    }
    async init() {
        await this.#shape?.init();
    }
    pause() {
        if (this.#paused) {
            return;
        }
        this.#emitDelay = undefined;
    }
    play() {
        if (this.#paused) {
            return;
        }
        if (!((this.#lifeCount > minLifeCount || this.#immortal || !this.options.life.count) &&
            (this.#firstSpawn || this.#currentSpawnDelay >= (this.#spawnDelay ?? defaultSpawnDelay)))) {
            return;
        }
        const container = this.#container;
        if (this.#emitDelay === undefined) {
            const delay = (0, engine_1.getRangeValue)(this.options.rate.delay);
            this.#emitDelay = container.retina.reduceFactor
                ? (delay * engine_1.millisecondsToSeconds) / container.retina.reduceFactor
                : Infinity;
        }
        if (this.#lifeCount > minLifeCount || this.#immortal) {
            this.#prepareToDie();
        }
    }
    resize() {
        const container = this.#container;
        if (!this.#positionOverride) {
            const initialPosition = this.#initialPosition;
            this.position =
                initialPosition && (0, engine_1.isPointInside)(initialPosition, container.canvas.size, engine_1.Vector.origin)
                    ? initialPosition
                    : this.#calcPosition();
        }
        this.#size = this.#calcSize();
        this.size =
            this.#size.mode === engine_1.PixelMode.percent
                ? {
                    width: (this.#size.width / engine_1.percentDenominator) * container.canvas.size.width,
                    height: (this.#size.height / engine_1.percentDenominator) * container.canvas.size.height,
                }
                : { width: this.#size.width, height: this.#size.height };
        this.#shape?.resize(this.position, this.size);
    }
    setPosition(position) {
        this.#positionOverride = true;
        this.position = { ...position };
        this.#shape?.resize(this.position, this.size);
    }
    update(delta) {
        if (this.#paused) {
            return;
        }
        const container = this.#container;
        if (this.#firstSpawn) {
            this.#firstSpawn = false;
            this.#currentSpawnDelay = this.#spawnDelay ?? defaultSpawnDelay;
            this.#currentEmitDelay = this.#emitDelay ?? defaultEmitDelay;
        }
        if (!this.#startParticlesAdded) {
            this.#startParticlesAdded = true;
            this.#emitParticles(this.options.startCount);
        }
        if (this.#duration !== undefined) {
            this.#currentDuration += delta.value;
            if (this.#currentDuration >= this.#duration) {
                this.pause();
                if (this.#spawnDelay !== undefined) {
                    this.#spawnDelay = undefined;
                }
                if (!this.#immortal) {
                    this.#lifeCount--;
                }
                if (this.#lifeCount > minLifeCount || this.#immortal) {
                    if (!this.#positionOverride) {
                        this.position = this.#calcPosition();
                        this.#shape?.resize(this.position, this.size);
                    }
                    this.#spawnDelay = container.retina.reduceFactor
                        ? ((0, engine_1.getRangeValue)(this.options.life.delay ?? defaultLifeDelay) * engine_1.millisecondsToSeconds) /
                            container.retina.reduceFactor
                        : Infinity;
                }
                else {
                    this.#destroy();
                }
                this.#currentDuration -= this.#duration;
                this.#duration = undefined;
            }
        }
        if (this.#spawnDelay !== undefined) {
            this.#currentSpawnDelay += delta.value;
            if (this.#currentSpawnDelay >= this.#spawnDelay) {
                this.#container.dispatchEvent("emitterPlay");
                this.play();
                this.#currentSpawnDelay -= this.#spawnDelay;
                this.#spawnDelay = undefined;
            }
        }
        if (this.#emitDelay !== undefined) {
            this.#currentEmitDelay += delta.value;
            if (this.#currentEmitDelay >= this.#emitDelay) {
                this.#emit();
                this.#currentEmitDelay -= this.#emitDelay;
            }
        }
    }
    #calcPosition() {
        const container = this.#container;
        if (this.options.domId) {
            const element = (0, engine_1.safeDocument)().getElementById(this.options.domId);
            if (element) {
                const elRect = element.getBoundingClientRect(), pxRatio = container.retina.pixelRatio;
                return {
                    x: (elRect.x + elRect.width * engine_1.half) * pxRatio,
                    y: (elRect.y + elRect.height * engine_1.half) * pxRatio,
                };
            }
        }
        return (0, engine_1.calcPositionOrRandomFromSizeRanged)({
            size: container.canvas.size,
            position: this.options.position,
        });
    }
    #calcSize() {
        const container = this.#container;
        if (this.options.domId) {
            const element = (0, engine_1.safeDocument)().getElementById(this.options.domId);
            if (element) {
                const elRect = element.getBoundingClientRect();
                return {
                    width: elRect.width * container.retina.pixelRatio,
                    height: elRect.height * container.retina.pixelRatio,
                    mode: engine_1.PixelMode.precise,
                };
            }
        }
        return (this.options.size ??
            (() => {
                const size = new EmitterSize_js_1.EmitterSize();
                size.load({
                    height: 0,
                    mode: engine_1.PixelMode.percent,
                    width: 0,
                });
                return size;
            })());
    }
    #destroy() {
        this.#mutationObserver?.disconnect();
        this.#mutationObserver = undefined;
        this.#resizeObserver?.disconnect();
        this.#resizeObserver = undefined;
        this.#removeCallback(this);
        this.#container.dispatchEvent("emitterDestroyed", {
            emitter: this,
        });
    }
    #emit() {
        if (this.#paused) {
            return;
        }
        const quantity = (0, engine_1.getRangeValue)(this.options.rate.quantity);
        this.#emitParticles(quantity);
    }
    #emitParticles(quantity) {
        const singleParticlesOptions = ((0, engine_1.itemFromSingleOrMultiple)(this.#particlesOptions) ??
            {}), fillHslAnimation = this.options.spawn.fill?.color?.animation, fillEnabled = this.options.spawn.fill?.enable ?? !!this.options.spawn.fill?.color, fillOpacity = this.options.spawn.fill?.opacity === undefined
            ? engine_1.defaultOpacity
            : (0, engine_1.getRangeValue)(this.options.spawn.fill.opacity), strokeHslAnimation = this.options.spawn.stroke?.color?.animation, strokeOpacity = this.options.spawn.stroke?.opacity === undefined
            ? engine_1.defaultOpacity
            : (0, engine_1.getRangeValue)(this.options.spawn.stroke.opacity), strokeWidth = this.options.spawn.stroke?.width === undefined
            ? defaultStrokeWidth
            : (0, engine_1.getRangeValue)(this.options.spawn.stroke.width), reduceFactor = this.#container.retina.reduceFactor, needsFillColorAnimation = !!fillHslAnimation, needsStrokeColorAnimation = !!strokeHslAnimation, needsShapeData = !!this.#shape, needsColorAnimation = needsFillColorAnimation || needsStrokeColorAnimation, needsCopy = needsColorAnimation || needsShapeData, maxValues = needsColorAnimation ? { h: engine_1.hMax, s: engine_1.sMax, l: engine_1.lMax } : null, shapeOptions = this.options.shape;
        for (let i = 0; i < quantity * reduceFactor; i++) {
            const particlesOptions = needsCopy
                ? (0, engine_1.deepExtend)({}, singleParticlesOptions)
                : singleParticlesOptions;
            this.spawnFillOpacity = fillOpacity;
            this.spawnFillEnabled = fillEnabled;
            this.spawnStrokeOpacity = strokeOpacity;
            this.spawnStrokeWidth = strokeWidth;
            if (this.spawnFillColor) {
                if (fillHslAnimation && maxValues) {
                    this.spawnFillColor.h = this.#setColorAnimation(fillHslAnimation.h, this.spawnFillColor.h, maxValues.h, colorFactor);
                    this.spawnFillColor.s = this.#setColorAnimation(fillHslAnimation.s, this.spawnFillColor.s, maxValues.s);
                    this.spawnFillColor.l = this.#setColorAnimation(fillHslAnimation.l, this.spawnFillColor.l, maxValues.l);
                }
                setParticlesOptionsFillColor(particlesOptions, this.spawnFillColor, this.spawnFillOpacity, this.spawnFillEnabled);
            }
            if (this.spawnStrokeColor) {
                if (strokeHslAnimation && maxValues) {
                    this.spawnStrokeColor.h = this.#setColorAnimation(strokeHslAnimation.h, this.spawnStrokeColor.h, maxValues.h, colorFactor);
                    this.spawnStrokeColor.s = this.#setColorAnimation(strokeHslAnimation.s, this.spawnStrokeColor.s, maxValues.s);
                    this.spawnStrokeColor.l = this.#setColorAnimation(strokeHslAnimation.l, this.spawnStrokeColor.l, maxValues.l);
                }
                setParticlesOptionsStrokeColor(particlesOptions, this.spawnStrokeColor, this.spawnStrokeOpacity, this.spawnStrokeWidth);
            }
            let position = this.position;
            if (this.#shape) {
                const shapePosData = this.#shape.randomPosition();
                if (shapePosData) {
                    position = shapePosData.position;
                    const replaceData = shapeOptions.replace;
                    if (replaceData.color && shapePosData.color) {
                        setParticlesOptionsFillColor(particlesOptions, shapePosData.color, replaceData.opacity ? (shapePosData.opacity ?? engine_1.defaultOpacity) : engine_1.defaultOpacity, true);
                    }
                }
                else {
                    position = null;
                }
            }
            if (position) {
                this.#container.particles.addParticle(position, particlesOptions);
            }
        }
    }
    #prepareToDie() {
        if (this.#paused) {
            return;
        }
        const duration = this.options.life.duration !== undefined ? (0, engine_1.getRangeValue)(this.options.life.duration) : undefined, minDuration = 0, minLifeCount = 0;
        if ((this.#lifeCount > minLifeCount || this.#immortal) && duration !== undefined && duration > minDuration) {
            this.#duration = duration * engine_1.millisecondsToSeconds;
        }
    }
    #setColorAnimation(animation, initValue, maxValue, factor = defaultColorAnimationFactor) {
        const container = this.#container;
        if (!animation.enable) {
            return initValue;
        }
        const colorOffset = (0, engine_1.randomInRangeValue)(animation.offset), delay = (0, engine_1.getRangeValue)(this.options.rate.delay), emitFactor = container.retina.reduceFactor
            ? (delay * engine_1.millisecondsToSeconds) / container.retina.reduceFactor
            : Infinity, colorSpeed = (0, engine_1.getRangeValue)(animation.speed);
        return (initValue + (colorSpeed * container.fpsLimit) / emitFactor + colorOffset * factor) % maxValue;
    }
}
exports.EmitterInstance = EmitterInstance;
