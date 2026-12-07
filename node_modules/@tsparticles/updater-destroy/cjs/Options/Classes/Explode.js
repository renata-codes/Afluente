"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Explode = void 0;
const engine_1 = require("@tsparticles/engine");
class Explode {
    maxSizeFactor = 3;
    speed = 2;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "maxSizeFactor", data.maxSizeFactor);
        (0, engine_1.loadProperty)(this, "speed", data.speed);
    }
}
exports.Explode = Explode;
