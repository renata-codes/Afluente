"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RollLight = void 0;
const engine_1 = require("@tsparticles/engine");
class RollLight {
    enable = false;
    value = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadRangeProperty)(this, "value", data.value);
    }
}
exports.RollLight = RollLight;
