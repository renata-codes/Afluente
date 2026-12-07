"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeSquare = loadEmittersShapeSquare;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const EmittersSquareShapeGenerator_js_1 = require("./EmittersSquareShapeGenerator.js");
async function loadEmittersShapeSquare(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_emitters_1.ensureEmittersPluginLoaded)(e);
        e.pluginManager.addEmitterShapeGenerator?.("square", new EmittersSquareShapeGenerator_js_1.EmittersSquareShapeGenerator());
    });
}
