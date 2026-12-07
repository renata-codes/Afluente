"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwinkleLinksValues = void 0;
const engine_1 = require("@tsparticles/engine");
class TwinkleLinksValues {
    color;
    enable = false;
    frequency = 0.05;
    opacity = 1;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadProperty)(this, "frequency", data.frequency);
        (0, engine_1.loadRangeProperty)(this, "opacity", data.opacity);
    }
}
exports.TwinkleLinksValues = TwinkleLinksValues;
