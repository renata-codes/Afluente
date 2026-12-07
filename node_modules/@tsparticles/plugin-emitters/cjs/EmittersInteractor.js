"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersInteractor = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const Emitter_js_1 = require("./Options/Classes/Emitter.js");
const EmitterClickMode_js_1 = require("./Enums/EmitterClickMode.js");
const EmittersPluginInstance_js_1 = require("./EmittersPluginInstance.js");
const constants_js_1 = require("./constants.js");
const emittersMode = EmitterClickMode_js_1.EmitterClickMode.emitter;
class EmittersInteractor extends plugin_interactivity_1.ExternalInteractorBase {
    handleClickMode;
    maxDistance;
    #dragging = false;
    #draggingEmitter;
    #instancesManager;
    constructor(instancesManager, container) {
        super(container);
        this.#instancesManager = instancesManager;
        this.maxDistance = 0;
        this.handleClickMode = (mode, interactivityData) => {
            const container = this.container, options = container.actualOptions, modeEmitters = options.interactivity.modes.emitters;
            if (!modeEmitters || mode !== emittersMode) {
                return;
            }
            let emittersModeOptions;
            if ((0, engine_1.isArray)(modeEmitters.value)) {
                const minLength = 0, modeEmittersCount = modeEmitters.value.length;
                if (modeEmittersCount > minLength && modeEmitters.random.enable) {
                    emittersModeOptions = [];
                    const usedIndexes = new Set();
                    for (let i = 0; i < modeEmitters.random.count; i++) {
                        const idx = Math.floor((0, engine_1.getRandom)() * modeEmitters.value.length);
                        if (usedIndexes.has(idx) && usedIndexes.size < modeEmittersCount) {
                            i--;
                            continue;
                        }
                        usedIndexes.add(idx);
                        const selectedOptions = (0, engine_1.itemFromArray)(modeEmitters.value, idx);
                        if (!selectedOptions) {
                            continue;
                        }
                        emittersModeOptions.push(selectedOptions);
                    }
                }
                else {
                    emittersModeOptions = modeEmitters.value;
                }
            }
            else {
                emittersModeOptions = modeEmitters.value;
            }
            const emittersOptions = emittersModeOptions, ePosition = interactivityData.mouse.clickPosition;
            void (0, engine_1.executeOnSingleOrMultiple)(emittersOptions, async (emitter) => {
                await this.#instancesManager.addEmitter(this.container, emitter, ePosition);
            });
        };
    }
    clear() {
    }
    init() {
    }
    interact(interactivityData, delta) {
        const container = this.container, emitters = this.#instancesManager.getArray(container), updateEmitters = !container.plugins.some(plugin => plugin instanceof EmittersPluginInstance_js_1.EmittersPluginInstance);
        if (!interactivityData.mouse.clicking) {
            this.#dragging = false;
            this.#draggingEmitter = undefined;
        }
        for (const emitter of emitters) {
            if (emitter.options.draggable && !emitter.options.domId) {
                const mouse = interactivityData.mouse;
                if (mouse.clicking && mouse.downPosition) {
                    if (!this.#dragging) {
                        const inside = Math.abs(mouse.downPosition.x - emitter.position.x) <= emitter.size.width * engine_1.half &&
                            Math.abs(mouse.downPosition.y - emitter.position.y) <= emitter.size.height * engine_1.half;
                        if (inside) {
                            this.#dragging = true;
                            this.#draggingEmitter = emitter;
                        }
                    }
                }
                if (this.#dragging && this.#draggingEmitter === emitter && mouse.position) {
                    emitter.setPosition(mouse.position);
                }
            }
            if (updateEmitters) {
                emitter.update(delta);
            }
        }
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity).events;
        if (!mouse.clicking && this.#dragging) {
            this.#dragging = false;
            this.#draggingEmitter = undefined;
        }
        if (this.#dragging) {
            return true;
        }
        if (mouse.clicking &&
            this.#instancesManager.getArray(container).some(emitter => emitter.options.draggable && !emitter.options.domId)) {
            return true;
        }
        if (!mouse.clickPosition || !events.onClick.enable) {
            return false;
        }
        return (0, engine_1.isInArray)(emittersMode, events.onClick.mode);
    }
    loadModeOptions(options, ...sources) {
        options.emitters = {
            random: constants_js_1.defaultRandomOptions,
            value: [],
        };
        for (const source of sources) {
            if (!source?.emitters) {
                continue;
            }
            if ((0, engine_1.isArray)(source.emitters)) {
                for (const emitter of source.emitters) {
                    const tmp = new Emitter_js_1.Emitter();
                    tmp.load(emitter);
                    options.emitters.value.push(tmp);
                }
            }
            else if ("value" in source.emitters) {
                const emitterModeOptions = source.emitters;
                options.emitters.random.enable = emitterModeOptions.random?.enable ?? options.emitters.random.enable;
                options.emitters.random.count = emitterModeOptions.random?.count ?? options.emitters.random.count;
                if ((0, engine_1.isArray)(emitterModeOptions.value)) {
                    for (const emitter of emitterModeOptions.value) {
                        const tmp = new Emitter_js_1.Emitter();
                        tmp.load(emitter);
                        options.emitters.value.push(tmp);
                    }
                }
                else {
                    const tmp = new Emitter_js_1.Emitter();
                    tmp.load(emitterModeOptions.value);
                    options.emitters.value.push(tmp);
                }
            }
            else {
                const tmp = new Emitter_js_1.Emitter();
                tmp.load(source.emitters);
                options.emitters.value.push(tmp);
            }
        }
    }
    removeEmitter(emitter) {
        const index = this.#instancesManager.getArray(this.container).indexOf(emitter), deleteCount = 1;
        if (index >= engine_1.minIndex) {
            this.#instancesManager.getArray(this.container).splice(index, deleteCount);
        }
    }
    reset() {
    }
}
exports.EmittersInteractor = EmittersInteractor;
