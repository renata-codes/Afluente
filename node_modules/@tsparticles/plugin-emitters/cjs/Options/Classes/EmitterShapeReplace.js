"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterShapeReplace = void 0;
const engine_1 = require("@tsparticles/engine");
class EmitterShapeReplace {
    color = false;
    opacity = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "color", data.color);
        (0, engine_1.loadProperty)(this, "opacity", data.opacity);
    }
}
exports.EmitterShapeReplace = EmitterShapeReplace;
