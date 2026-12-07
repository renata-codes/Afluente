"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tilt = void 0;
const engine_1 = require("@tsparticles/engine");
const TiltDirection_js_1 = require("../../TiltDirection.js");
const TiltAnimation_js_1 = require("./TiltAnimation.js");
class Tilt extends engine_1.ValueWithRandom {
    animation = new TiltAnimation_js_1.TiltAnimation();
    direction = TiltDirection_js_1.TiltDirection.clockwise;
    enable = false;
    load(data) {
        super.load(data);
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.animation.load(data.animation);
        (0, engine_1.loadProperty)(this, "direction", data.direction);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
    }
}
exports.Tilt = Tilt;
