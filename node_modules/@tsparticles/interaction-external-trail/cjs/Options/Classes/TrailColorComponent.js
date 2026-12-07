"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailColorComponent = void 0;
const engine_1 = require("@tsparticles/engine");
const TrailColorWeight_js_1 = require("./TrailColorWeight.js");
class TrailColorComponent {
    value;
    weights = new TrailColorWeight_js_1.TrailColorWeight();
    load(data) {
        if (!data) {
            return;
        }
        if (data.weights) {
            this.weights ??= new TrailColorWeight_js_1.TrailColorWeight();
            this.weights.load(data.weights);
        }
        if (!(0, engine_1.isNull)(data.value)) {
            this.value = (0, engine_1.setRangeValue)(data.value);
        }
    }
}
exports.TrailColorComponent = TrailColorComponent;
