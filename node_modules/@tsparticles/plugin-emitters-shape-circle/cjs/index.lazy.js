"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeCircle = loadEmittersShapeCircle;
async function loadEmittersShapeCircle(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersCircleShapeGenerator } = await import("./EmittersCircleShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("circle", new EmittersCircleShapeGenerator());
    });
}
