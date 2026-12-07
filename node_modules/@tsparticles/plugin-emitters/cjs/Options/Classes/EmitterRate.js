"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterRate = void 0;
const engine_1 = require("@tsparticles/engine");
class EmitterRate {
    delay = 0.1;
    quantity = 1;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadRangeProperty)(this, "quantity", data.quantity);
        (0, engine_1.loadRangeProperty)(this, "delay", data.delay);
    }
}
exports.EmitterRate = EmitterRate;
