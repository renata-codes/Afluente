"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorberSplit = void 0;
const engine_1 = require("@tsparticles/engine");
const defaultQuantity = 4, minQuantity = 0, maxQuantity = 1000;
class AbsorberSplit {
    enable = false;
    quantity = defaultQuantity;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        const quantity = data.quantity;
        if ((0, engine_1.isNumber)(quantity) && Number.isFinite(quantity)) {
            this.quantity = Math.min(Math.max(Math.trunc(quantity), minQuantity), maxQuantity);
        }
    }
}
exports.AbsorberSplit = AbsorberSplit;
