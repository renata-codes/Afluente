"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterSize = void 0;
const engine_1 = require("@tsparticles/engine");
class EmitterSize {
    height = 0;
    mode = engine_1.PixelMode.percent;
    width = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "mode", data.mode);
        (0, engine_1.loadProperty)(this, "height", data.height);
        (0, engine_1.loadProperty)(this, "width", data.width);
    }
}
exports.EmitterSize = EmitterSize;
