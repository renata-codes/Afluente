"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailColorCoords = void 0;
const TrailColorComponent_js_1 = require("./TrailColorComponent.js");
class TrailColorCoords {
    h = new TrailColorComponent_js_1.TrailColorComponent();
    l = new TrailColorComponent_js_1.TrailColorComponent();
    s = new TrailColorComponent_js_1.TrailColorComponent();
    load(data) {
        if (!data) {
            return;
        }
        if (data.h) {
            this.h ??= new TrailColorComponent_js_1.TrailColorComponent();
            this.h.load(data.h);
        }
        if (data.s) {
            this.s ??= new TrailColorComponent_js_1.TrailColorComponent();
            this.s.load(data.s);
        }
        if (data.l) {
            this.l ??= new TrailColorComponent_js_1.TrailColorComponent();
            this.l.load(data.l);
        }
    }
}
exports.TrailColorCoords = TrailColorCoords;
