"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validTypes = void 0;
exports.drawText = drawText;
const engine_1 = require("@tsparticles/engine");
exports.validTypes = ["text", "character", "char", "multiline-text"];
const firstIndex = 0, minLength = 0;
function drawText(data) {
    const { context, particle, fill, stroke, radius, opacity } = data, character = particle.shapeData;
    if (!character) {
        return;
    }
    const textData = character.value;
    particle.textLines ??= (0, engine_1.itemFromSingleOrMultiple)(textData, particle.randomIndexData)?.split("\n") ?? [];
    particle.maxTextLength ??= particle.textLines.length
        ? Math.max(...particle.textLines.map(t => t.length))
        : (particle.textLines[firstIndex]?.length ?? minLength);
    if (!particle.textLines.length || !particle.maxTextLength) {
        return;
    }
    const lines = particle.textLines, style = character.style ?? "", weight = character.weight ?? "400", font = character.font ?? "Verdana", size = (Math.round(radius) * engine_1.double) / (lines.length * particle.maxTextLength);
    context.font = `${style} ${weight} ${size.toString()}px "${font}"`;
    const originalGlobalAlpha = context.globalAlpha;
    context.globalAlpha = opacity;
    for (let i = 0; i < lines.length; i++) {
        const currentLine = lines[i];
        if (!currentLine) {
            continue;
        }
        drawTextLine(context, currentLine, size, i, fill, stroke);
    }
    context.globalAlpha = originalGlobalAlpha;
}
function drawTextLine(context, line, size, index, fill, stroke) {
    const pos = {
        x: -(line.length * size * engine_1.half),
        y: size * engine_1.half + index * size,
    };
    if (fill) {
        context.fillText(line, pos.x, pos.y);
    }
    if (stroke) {
        context.strokeText(line, pos.x, pos.y);
    }
}
