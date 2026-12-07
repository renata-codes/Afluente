"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersInteraction = loadEmittersInteraction;
async function loadEmittersInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const [{ ensureInteractivityPluginLoaded }, { addEmittersShapesManager }, { getEmittersInstancesManager },] = await Promise.all([
            import("@tsparticles/plugin-interactivity/lazy"),
            import("./addEmittersShapesManager.js"),
            import("./getEmittersInstancesManager.js"),
        ]), instancesManager = await getEmittersInstancesManager(e);
        ensureInteractivityPluginLoaded(e);
        await addEmittersShapesManager(e);
        e.pluginManager.addInteractor?.("externalEmitters", async (container) => {
            const { EmittersInteractor } = await import("./EmittersInteractor.js");
            return new EmittersInteractor(instancesManager, container);
        });
    });
}
__exportStar(require("./EmitterShapeBase.js"), exports);
__exportStar(require("./Enums/EmitterClickMode.js"), exports);
