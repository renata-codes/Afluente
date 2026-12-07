"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Wobble = void 0;
const engine_1 = require("@tsparticles/engine");
const WobbleSpeed_js_1 = require("./WobbleSpeed.js");
class Wobble {
    distance = 5;
    enable = false;
    speed = new WobbleSpeed_js_1.WobbleSpeed();
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadRangeProperty)(this, "distance", data.distance);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        if (data.speed !== undefined) {
            if ((0, engine_1.isNumber)(data.speed)) {
                this.speed.load({ angle: data.speed });
            }
            else {
                const rangeSpeed = data.speed;
                if ("min" in rangeSpeed) {
                    this.speed.load({ angle: rangeSpeed });
                }
                else {
                    this.speed.load(data.speed);
                }
            }
        }
    }
}
exports.Wobble = Wobble;
