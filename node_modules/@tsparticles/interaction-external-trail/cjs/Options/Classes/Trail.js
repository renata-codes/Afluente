"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trail = void 0;
const engine_1 = require("@tsparticles/engine");
const TrailColorCoords_js_1 = require("./TrailColorCoords.js");
class Trail {
    colorCoords = new TrailColorCoords_js_1.TrailColorCoords();
    delay = 1;
    particles;
    pauseOnStop = false;
    quantity = 1;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "delay", data.delay);
        (0, engine_1.loadProperty)(this, "quantity", data.quantity);
        (0, engine_1.loadProperty)(this, "pauseOnStop", data.pauseOnStop);
        if (data.particles !== undefined) {
            this.particles = (0, engine_1.deepExtend)({}, data.particles);
        }
        if (data.colorCoords) {
            this.colorCoords ??= new TrailColorCoords_js_1.TrailColorCoords();
            this.colorCoords.load(data.colorCoords);
        }
    }
}
exports.Trail = Trail;
