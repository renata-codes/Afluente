"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
const canvas_utils_1 = require("@tsparticles/canvas-utils");
const firstIndex = 0, minLength = 0;
class TextDrawer {
    draw(data) {
        (0, Utils_js_1.drawText)(data);
    }
    async init(container) {
        const options = container.actualOptions;
        if (Utils_js_1.validTypes.find(t => (0, engine_1.isInArray)(t, options.particles.shape.type))) {
            const shapeOptions = Utils_js_1.validTypes
                .map(t => options.particles.shape.options[t])
                .find(t => !!t), promises = [];
            (0, engine_1.executeOnSingleOrMultiple)(shapeOptions, shape => {
                promises.push((0, canvas_utils_1.loadFont)(shape.font, shape.weight));
            });
            await Promise.all(promises);
        }
    }
    particleInit(_container, particle) {
        if (!particle.shape || !Utils_js_1.validTypes.includes(particle.shape)) {
            return;
        }
        const character = particle.shapeData;
        if (character === undefined) {
            return;
        }
        const textData = character.value;
        if (!textData) {
            return;
        }
        particle.textLines = (0, engine_1.itemFromSingleOrMultiple)(textData, particle.randomIndexData)?.split("\n") ?? [];
        particle.maxTextLength = particle.textLines.length
            ? Math.max(...particle.textLines.map(t => t.length))
            : (particle.textLines[firstIndex]?.length ?? minLength);
    }
}
exports.TextDrawer = TextDrawer;
