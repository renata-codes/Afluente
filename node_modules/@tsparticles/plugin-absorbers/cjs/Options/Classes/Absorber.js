"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Absorber = void 0;
const engine_1 = require("@tsparticles/engine");
const AbsorberLife_js_1 = require("./AbsorberLife.js");
const AbsorberSize_js_1 = require("./AbsorberSize.js");
const AbsorberSplit_js_1 = require("./AbsorberSplit.js");
class Absorber {
    color;
    destroy;
    draggable;
    life;
    name;
    opacity;
    orbits;
    position;
    size;
    split;
    constructor() {
        this.color = new engine_1.OptionsColor();
        this.color.value = "#000000";
        this.draggable = false;
        this.opacity = 1;
        this.destroy = true;
        this.orbits = false;
        this.life = new AbsorberLife_js_1.AbsorberLife();
        this.size = new AbsorberSize_js_1.AbsorberSize();
        this.split = new AbsorberSplit_js_1.AbsorberSplit();
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
        (0, engine_1.loadProperty)(this, "draggable", data.draggable);
        if (data.life !== undefined) {
            this.life.load(data.life);
        }
        this.name = data.name;
        (0, engine_1.loadProperty)(this, "opacity", data.opacity);
        if (data.position !== undefined) {
            this.position = {};
            if (data.position.x !== undefined) {
                this.position.x = (0, engine_1.setRangeValue)(data.position.x);
            }
            if (data.position.y !== undefined) {
                this.position.y = (0, engine_1.setRangeValue)(data.position.y);
            }
        }
        if (data.size !== undefined) {
            this.size.load(data.size);
        }
        if (data.split !== undefined) {
            this.split.load(data.split);
        }
        (0, engine_1.loadProperty)(this, "destroy", data.destroy);
        (0, engine_1.loadProperty)(this, "orbits", data.orbits);
    }
}
exports.Absorber = Absorber;
