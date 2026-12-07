"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersInstancesManager = void 0;
const engine_1 = require("@tsparticles/engine");
const Emitter_js_1 = require("./Options/Classes/Emitter.js");
const defaultIndex = 0;
class EmittersInstancesManager {
    #containerArrays;
    #pluginManager;
    constructor(pluginManager) {
        this.#containerArrays = new Map();
        this.#pluginManager = pluginManager;
    }
    async addEmitter(container, options, position) {
        return this.addEmitters(container, [{ options, position }]).then(t => t[defaultIndex]);
    }
    async addEmitters(container, emitters) {
        const { EmitterInstance } = await import("./EmitterInstance.js"), res = [];
        for (const { options, position } of emitters) {
            const emitterOptions = new Emitter_js_1.Emitter();
            emitterOptions.load(options);
            const emitter = new EmitterInstance(this.#pluginManager, container, (emitter) => {
                this.removeEmitter(container, emitter);
            }, emitterOptions, position);
            await emitter.init();
            this.getArray(container).push(emitter);
            res.push(emitter);
        }
        return res;
    }
    clear(container) {
        this.initContainer(container);
        this.#containerArrays.set(container, []);
    }
    getArray(container) {
        this.initContainer(container);
        let array = this.#containerArrays.get(container);
        if (!array) {
            array = [];
            this.#containerArrays.set(container, array);
        }
        return array;
    }
    initContainer(container) {
        if (this.#containerArrays.has(container)) {
            return;
        }
        this.#containerArrays.set(container, []);
        container.getEmitter = (idxOrName) => {
            const array = this.getArray(container);
            return idxOrName === undefined || (0, engine_1.isNumber)(idxOrName)
                ? array[idxOrName ?? defaultIndex]
                : array.find(t => t.name === idxOrName);
        };
        container.addEmitter = async (options, position) => this.addEmitter(container, options, position);
        container.addEmitters = async (emitters) => this.addEmitters(container, emitters);
        container.removeEmitter = (idxOrName) => {
            const emitter = container.getEmitter?.(idxOrName);
            if (emitter) {
                this.removeEmitter(container, emitter);
            }
        };
        container.playEmitter = (idxOrName) => {
            const emitter = container.getEmitter?.(idxOrName);
            if (emitter) {
                emitter.externalPlay();
            }
        };
        container.pauseEmitter = (idxOrName) => {
            const emitter = container.getEmitter?.(idxOrName);
            if (emitter) {
                emitter.externalPause();
            }
        };
    }
    removeEmitter(container, emitter) {
        const index = this.getArray(container).indexOf(emitter), deleteCount = 1;
        if (index >= engine_1.minIndex) {
            this.getArray(container).splice(index, deleteCount);
        }
    }
}
exports.EmittersInstancesManager = EmittersInstancesManager;
