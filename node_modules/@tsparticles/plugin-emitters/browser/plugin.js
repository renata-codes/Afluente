import { EmittersPlugin } from "./EmittersPlugin.js";
import { ErrorMessages } from "./ErrorMessages.js";
import { addEmittersShapesManager } from "./addEmittersShapesManager.js";
import { addErrorMessages } from "@tsparticles/engine";
import { getEmittersInstancesManager } from "./getEmittersInstancesManager.js";
export async function loadEmittersPluginSimple(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const instancesManager = await getEmittersInstancesManager(e);
        await addEmittersShapesManager(e);
        e.pluginManager.addPlugin(new EmittersPlugin(instancesManager));
    });
}
export * from "./EmitterShapeBase.js";
export * from "./Enums/EmitterClickMode.js";
