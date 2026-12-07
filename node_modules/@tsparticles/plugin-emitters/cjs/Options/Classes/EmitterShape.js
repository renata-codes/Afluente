"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterShape = void 0;
const engine_1 = require("@tsparticles/engine");
const EmitterShapeReplace_js_1 = require("./EmitterShapeReplace.js");
class EmitterShape {
    options = {};
    replace = new EmitterShapeReplace_js_1.EmitterShapeReplace();
    type = "square";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.options !== undefined) {
            this.options = (0, engine_1.deepExtend)({}, data.options ?? {});
        }
        this.replace.load(data.replace);
        (0, engine_1.loadProperty)(this, "type", data.type);
    }
}
exports.EmitterShape = EmitterShape;
