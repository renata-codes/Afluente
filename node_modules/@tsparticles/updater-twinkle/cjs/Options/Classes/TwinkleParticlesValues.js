"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwinkleParticlesValues = void 0;
const engine_1 = require("@tsparticles/engine");
class TwinkleParticlesValues {
    enable = false;
    fillColor;
    frequency = 0.05;
    opacity = 1;
    strokeColor;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.fillColor !== undefined) {
            this.fillColor = engine_1.OptionsColor.create(this.fillColor, data.fillColor);
        }
        if (data.strokeColor !== undefined) {
            this.strokeColor = engine_1.OptionsColor.create(this.strokeColor, data.strokeColor);
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadProperty)(this, "frequency", data.frequency);
        (0, engine_1.loadRangeProperty)(this, "opacity", data.opacity);
    }
}
exports.TwinkleParticlesValues = TwinkleParticlesValues;
