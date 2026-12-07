import { ErrorMessages } from "./ErrorMessages.js";
import { addErrorMessages } from "@tsparticles/engine/lazy";
export async function loadEmittersPluginSimple(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const [{ addEmittersShapesManager }, { getEmittersInstancesManager }, { EmittersPlugin },] = await Promise.all([
            import("./addEmittersShapesManager.js"),
            import("./getEmittersInstancesManager.js"),
            import("./EmittersPlugin.js"),
        ]), instancesManager = await getEmittersInstancesManager(e);
        await addEmittersShapesManager(e);
        e.pluginManager.addPlugin(new EmittersPlugin(instancesManager));
    });
}
export * from "./EmitterShapeBase.js";
export * from "./Enums/EmitterClickMode.js";
