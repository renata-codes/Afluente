"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeSquare = loadEmittersShapeSquare;
async function loadEmittersShapeSquare(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersSquareShapeGenerator } = await import("./EmittersSquareShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("square", new EmittersSquareShapeGenerator());
    });
}
