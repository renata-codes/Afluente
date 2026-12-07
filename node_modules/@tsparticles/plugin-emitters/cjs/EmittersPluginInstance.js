"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
class EmittersPluginInstance {
    #container;
    #instancesManager;
    constructor(instancesManager, container) {
        this.#instancesManager = instancesManager;
        this.#container = container;
        this.#instancesManager.initContainer(container);
    }
    draw(context, _delta) {
        for (const emitter of this.#instancesManager.getArray(this.#container)) {
            emitter.draw(context);
        }
    }
    async init() {
        const emittersOptions = this.#container.actualOptions.emitters;
        if ((0, engine_1.isArray)(emittersOptions)) {
            for (const emitterOptions of emittersOptions) {
                await this.#instancesManager.addEmitter(this.#container, emitterOptions);
            }
        }
        else {
            await this.#instancesManager.addEmitter(this.#container, emittersOptions);
        }
    }
    pause() {
        for (const emitter of this.#instancesManager.getArray(this.#container)) {
            emitter.pause();
        }
    }
    play() {
        for (const emitter of this.#instancesManager.getArray(this.#container)) {
            emitter.play();
        }
    }
    resize() {
        for (const emitter of this.#instancesManager.getArray(this.#container)) {
            emitter.resize();
        }
    }
    stop() {
        this.#instancesManager.clear(this.#container);
    }
    update(delta) {
        this.#instancesManager.getArray(this.#container).forEach(emitter => {
            emitter.update(delta);
        });
    }
}
exports.EmittersPluginInstance = EmittersPluginInstance;
