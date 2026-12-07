"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addEmittersShapesManager = addEmittersShapesManager;
async function addEmittersShapesManager(e) {
    const { ShapeManager } = await import("./ShapeManager.js"), pluginManager = e.pluginManager;
    pluginManager.emitterShapeManager ??= new ShapeManager();
    pluginManager.addEmitterShapeGenerator ??= (name, generator) => {
        pluginManager.emitterShapeManager?.addShapeGenerator(name, generator);
    };
}
