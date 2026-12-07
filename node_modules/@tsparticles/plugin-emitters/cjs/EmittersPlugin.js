"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersPlugin = void 0;
const engine_1 = require("@tsparticles/engine");
const Emitter_js_1 = require("./Options/Classes/Emitter.js");
class EmittersPlugin {
    id = "emitters";
    #instancesManager;
    constructor(instancesManager) {
        this.#instancesManager = instancesManager;
    }
    async getPlugin(container) {
        const { EmittersPluginInstance } = await import("./EmittersPluginInstance.js");
        return new EmittersPluginInstance(this.#instancesManager, container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        if (source?.emitters) {
            options.emitters = (0, engine_1.executeOnSingleOrMultiple)(source.emitters, emitter => {
                const tmp = new Emitter_js_1.Emitter();
                tmp.load(emitter);
                return tmp;
            });
        }
    }
    needsPlugin(options) {
        if (!options) {
            return false;
        }
        const emitters = options.emitters;
        return ((0, engine_1.isArray)(emitters) && !!emitters.length) || emitters !== undefined;
    }
}
exports.EmittersPlugin = EmittersPlugin;
