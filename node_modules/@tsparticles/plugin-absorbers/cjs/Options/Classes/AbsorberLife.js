"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorberLife = void 0;
const engine_1 = require("@tsparticles/engine");
class AbsorberLife {
    count;
    delay;
    duration;
    wait = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "count", data.count);
        (0, engine_1.loadRangeProperty)(this, "delay", data.delay);
        (0, engine_1.loadRangeProperty)(this, "duration", data.duration);
        (0, engine_1.loadProperty)(this, "wait", data.wait);
    }
}
exports.AbsorberLife = AbsorberLife;
