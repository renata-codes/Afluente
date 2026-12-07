"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorberSizeLimit = void 0;
const engine_1 = require("@tsparticles/engine");
class AbsorberSizeLimit {
    mass = 0;
    radius = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "mass", data.mass);
        (0, engine_1.loadProperty)(this, "radius", data.radius);
    }
}
exports.AbsorberSizeLimit = AbsorberSizeLimit;
