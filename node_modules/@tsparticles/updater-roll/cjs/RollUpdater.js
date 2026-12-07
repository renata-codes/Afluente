"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RollUpdater = void 0;
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
const Roll_js_1 = require("./Options/Classes/Roll.js");
class RollUpdater {
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
    }
    getTransformValues(particle) {
        const roll = particle.roll?.enable && particle.roll, rollHorizontal = roll && roll.horizontal, rollVertical = roll && roll.vertical;
        return {
            a: rollHorizontal ? Math.cos(roll.angle) : undefined,
            d: rollVertical ? Math.sin(roll.angle) : undefined,
        };
    }
    init(particle) {
        (0, Utils_js_1.initParticle)(this.#pluginManager, particle);
    }
    isEnabled(particle) {
        const roll = particle.options.roll;
        return !particle.destroyed && !particle.spawning && !!roll?.enable;
    }
    loadOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "roll", Roll_js_1.Roll, ...sources);
    }
    update(particle, delta) {
        if (!this.isEnabled(particle)) {
            return;
        }
        (0, Utils_js_1.updateRoll)(particle, delta);
    }
}
exports.RollUpdater = RollUpdater;
