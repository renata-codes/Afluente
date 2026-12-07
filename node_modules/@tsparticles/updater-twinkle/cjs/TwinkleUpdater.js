"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwinkleUpdater = void 0;
const engine_1 = require("@tsparticles/engine");
const Twinkle_js_1 = require("./Options/Classes/Twinkle.js");
class TwinkleUpdater {
    #container;
    #pluginManager;
    constructor(pluginManager, container) {
        this.#pluginManager = pluginManager;
        this.#container = container;
    }
    getColorStyles(particle, _context, _radius, opacity) {
        const pOptions = particle.options, container = this.#container, twinkleOptions = pOptions["twinkle"];
        if (!twinkleOptions) {
            return {};
        }
        const twinkle = twinkleOptions.particles, twinkling = twinkle.enable && (0, engine_1.getRandom)() < twinkle.frequency, zIndexOptions = particle.options.zIndex, zOffset = 1, zOpacityFactor = (zOffset - particle.zIndexFactor) ** zIndexOptions.opacityRate, twinklingOpacity = twinkling ? (0, engine_1.getRangeValue)(twinkle.opacity) * zOpacityFactor : opacity, twinkleFillRgb = (0, engine_1.rangeColorToHsl)(this.#pluginManager, twinkle.fillColor), twinkleStrokeRgb = (0, engine_1.rangeColorToHsl)(this.#pluginManager, twinkle.strokeColor), getTwinkleFillStyle = () => {
            if (!twinkleFillRgb) {
                return undefined;
            }
            return (0, engine_1.getStyleFromHsl)(twinkleFillRgb, container.hdr, twinklingOpacity, container.peakNits, container.hdrMode);
        }, getTwinkleStrokeStyle = () => {
            if (!twinkleStrokeRgb) {
                return undefined;
            }
            return (0, engine_1.getStyleFromHsl)(twinkleStrokeRgb, container.hdr, twinklingOpacity, container.peakNits, container.hdrMode);
        }, twinkleFillStyle = getTwinkleFillStyle(), twinkleStrokeStyle = getTwinkleStrokeStyle(), res = {}, needsTwinkle = twinkling && (!!twinkleFillStyle || !!twinkleStrokeStyle);
        res.fill = needsTwinkle ? twinkleFillStyle : undefined;
        res.stroke = needsTwinkle ? twinkleStrokeStyle : undefined;
        return res;
    }
    init() {
    }
    isEnabled(particle) {
        const pOptions = particle.options, twinkleOptions = pOptions.twinkle;
        if (!twinkleOptions) {
            return false;
        }
        return twinkleOptions.particles.enable;
    }
    loadOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "twinkle", Twinkle_js_1.Twinkle, ...sources);
    }
    update() {
    }
}
exports.TwinkleUpdater = TwinkleUpdater;
