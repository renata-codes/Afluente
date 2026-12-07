"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeCircle = loadEmittersShapeCircle;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const EmittersCircleShapeGenerator_js_1 = require("./EmittersCircleShapeGenerator.js");
async function loadEmittersShapeCircle(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_emitters_1.ensureEmittersPluginLoaded)(e);
        e.pluginManager.addEmitterShapeGenerator?.("circle", new EmittersCircleShapeGenerator_js_1.EmittersCircleShapeGenerator());
    });
}
