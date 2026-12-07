"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestroyBounds = void 0;
const engine_1 = require("@tsparticles/engine");
class DestroyBounds {
    bottom;
    left;
    right;
    top;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadRangeProperty)(this, "bottom", data.bottom);
        (0, engine_1.loadRangeProperty)(this, "left", data.left);
        (0, engine_1.loadRangeProperty)(this, "right", data.right);
        (0, engine_1.loadRangeProperty)(this, "top", data.top);
    }
}
exports.DestroyBounds = DestroyBounds;
