"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailColorWeight = void 0;
const engine_1 = require("@tsparticles/engine");
class TrailColorWeight {
    x = 0;
    y = 0;
    load(data) {
        if (!data) {
            return;
        }
        (0, engine_1.loadProperty)(this, "x", data.x);
        (0, engine_1.loadProperty)(this, "y", data.y);
    }
}
exports.TrailColorWeight = TrailColorWeight;
