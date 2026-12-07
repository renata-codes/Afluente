"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Drag = void 0;
const engine_1 = require("@tsparticles/engine");
const defaultMomentumFactor = 0.03, defaultPreserveMomentum = false;
class Drag {
    momentumFactor = defaultMomentumFactor;
    preserveMomentum = defaultPreserveMomentum;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "momentumFactor", data.momentumFactor);
        (0, engine_1.loadProperty)(this, "preserveMomentum", data.preserveMomentum);
    }
}
exports.Drag = Drag;
