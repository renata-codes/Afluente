"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorbersPlugin = void 0;
const engine_1 = require("@tsparticles/engine");
const Absorber_js_1 = require("./Options/Classes/Absorber.js");
class AbsorbersPlugin {
    id = "absorbers";
    #instancesManager;
    constructor(instancesManager) {
        this.#instancesManager = instancesManager;
    }
    async getPlugin(container) {
        const { AbsorbersPluginInstance } = await import("./AbsorbersPluginInstance.js");
        return new AbsorbersPluginInstance(container, this.#instancesManager);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        if (source?.absorbers) {
            options.absorbers = (0, engine_1.executeOnSingleOrMultiple)(source.absorbers, absorber => {
                const tmp = new Absorber_js_1.Absorber();
                tmp.load(absorber);
                return tmp;
            });
        }
    }
    needsPlugin(options) {
        if (!options) {
            return false;
        }
        const absorbers = options.absorbers;
        if ((0, engine_1.isArray)(absorbers)) {
            return !!absorbers.length;
        }
        else if (absorbers) {
            return true;
        }
        return false;
    }
}
exports.AbsorbersPlugin = AbsorbersPlugin;
