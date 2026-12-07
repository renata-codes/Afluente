"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Roll = void 0;
const engine_1 = require("@tsparticles/engine");
const RollLight_js_1 = require("./RollLight.js");
const RollMode_js_1 = require("../../RollMode.js");
class Roll {
    backColor;
    darken = new RollLight_js_1.RollLight();
    enable = false;
    enlighten = new RollLight_js_1.RollLight();
    mode = RollMode_js_1.RollMode.vertical;
    speed = 25;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.backColor !== undefined) {
            this.backColor = engine_1.OptionsColor.create(this.backColor, data.backColor);
        }
        this.darken.load(data.darken);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        this.enlighten.load(data.enlighten);
        (0, engine_1.loadProperty)(this, "mode", data.mode);
        (0, engine_1.loadRangeProperty)(this, "speed", data.speed);
    }
}
exports.Roll = Roll;
