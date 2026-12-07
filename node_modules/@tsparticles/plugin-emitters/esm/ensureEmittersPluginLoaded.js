import { ErrorCodes } from "./ErrorCodes.js";
import { getErrorMessage } from "@tsparticles/engine";
export function ensureEmittersPluginLoaded(e) {
    if (!e.pluginManager.addEmitterShapeGenerator) {
        throw new Error(getErrorMessage(ErrorCodes.emittersPluginNotLoaded));
    }
}
