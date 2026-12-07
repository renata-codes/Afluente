"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Twinkle = void 0;
const engine_1 = require("@tsparticles/engine");
const TwinkleLinksValues_js_1 = require("./TwinkleLinksValues.js");
const TwinkleParticlesValues_js_1 = require("./TwinkleParticlesValues.js");
class Twinkle {
    links = new TwinkleLinksValues_js_1.TwinkleLinksValues();
    particles = new TwinkleParticlesValues_js_1.TwinkleParticlesValues();
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.links.load(data.links);
        this.particles.load(data.particles);
    }
}
exports.Twinkle = Twinkle;
