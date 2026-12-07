"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterSpawn = void 0;
const engine_1 = require("@tsparticles/engine");
class EmitterSpawn {
    fill;
    stroke;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.fill) {
            this.fill ??= new engine_1.Fill();
            this.fill.load(data.fill);
        }
        if (data.stroke) {
            this.stroke ??= new engine_1.Stroke();
            this.stroke.load(data.stroke);
        }
    }
}
exports.EmitterSpawn = EmitterSpawn;
