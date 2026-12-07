"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emitter = void 0;
const engine_1 = require("@tsparticles/engine");
const EmitterLife_js_1 = require("./EmitterLife.js");
const EmitterRate_js_1 = require("./EmitterRate.js");
const EmitterShape_js_1 = require("./EmitterShape.js");
const EmitterSize_js_1 = require("./EmitterSize.js");
const EmitterSpawn_js_1 = require("./EmitterSpawn.js");
class Emitter {
    autoPlay = true;
    direction;
    domId;
    draggable = false;
    draw = false;
    fill = true;
    life = new EmitterLife_js_1.EmitterLife();
    name;
    particles;
    position;
    rate = new EmitterRate_js_1.EmitterRate();
    shape = new EmitterShape_js_1.EmitterShape();
    size;
    spawn = new EmitterSpawn_js_1.EmitterSpawn();
    spawnFillColor;
    spawnStrokeColor;
    startCount = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "autoPlay", data.autoPlay);
        if (data.size !== undefined) {
            this.size ??= new EmitterSize_js_1.EmitterSize();
            this.size.load(data.size);
        }
        (0, engine_1.loadProperty)(this, "direction", data.direction);
        (0, engine_1.loadProperty)(this, "domId", data.domId);
        (0, engine_1.loadProperty)(this, "draggable", data.draggable);
        (0, engine_1.loadProperty)(this, "draw", data.draw);
        (0, engine_1.loadProperty)(this, "fill", data.fill);
        this.life.load(data.life);
        (0, engine_1.loadProperty)(this, "name", data.name);
        this.particles = (0, engine_1.executeOnSingleOrMultiple)(data.particles, particles => {
            return (0, engine_1.deepExtend)({}, particles);
        });
        this.rate.load(data.rate);
        this.shape.load(data.shape);
        this.spawn.load(data.spawn);
        if (data.position !== undefined) {
            this.position = {};
            if (data.position.x !== undefined) {
                this.position.x = (0, engine_1.setRangeValue)(data.position.x);
            }
            if (data.position.y !== undefined) {
                this.position.y = (0, engine_1.setRangeValue)(data.position.y);
            }
        }
        if (data.spawnFillColor !== undefined) {
            this.spawnFillColor ??= new engine_1.AnimatableColor();
            this.spawnFillColor.load(data.spawnFillColor);
        }
        if (data.spawnStrokeColor !== undefined) {
            this.spawnStrokeColor ??= new engine_1.AnimatableColor();
            this.spawnStrokeColor.load(data.spawnStrokeColor);
        }
        (0, engine_1.loadProperty)(this, "startCount", data.startCount);
    }
}
exports.Emitter = Emitter;
