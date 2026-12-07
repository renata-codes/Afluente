"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorberSize = void 0;
const engine_1 = require("@tsparticles/engine");
const AbsorberSizeLimit_js_1 = require("./AbsorberSizeLimit.js");
class AbsorberSize extends engine_1.ValueWithRandom {
    density = 5;
    limit = new AbsorberSizeLimit_js_1.AbsorberSizeLimit();
    value = 50;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        super.load(data);
        (0, engine_1.loadProperty)(this, "density", data.density);
        if ((0, engine_1.isNumber)(data.limit)) {
            this.limit.radius = data.limit;
        }
        else {
            this.limit.load(data.limit);
        }
    }
}
exports.AbsorberSize = AbsorberSize;
