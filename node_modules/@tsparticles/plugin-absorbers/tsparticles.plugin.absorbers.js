(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Plugin v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.plugins = g.__tsParticlesInternals.plugins || {};
(function (exports, pluginInteractivity, engine) {
    'use strict';

    class AbsorberLife {
        count;
        delay;
        duration;
        wait = false;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            engine.loadProperty(this, "count", data.count);
            engine.loadRangeProperty(this, "delay", data.delay);
            engine.loadRangeProperty(this, "duration", data.duration);
            engine.loadProperty(this, "wait", data.wait);
        }
    }

    class AbsorberSizeLimit {
        mass = 0;
        radius = 0;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            engine.loadProperty(this, "mass", data.mass);
            engine.loadProperty(this, "radius", data.radius);
        }
    }

    class AbsorberSize extends engine.ValueWithRandom {
        density = 5;
        limit = new AbsorberSizeLimit();
        value = 50;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            super.load(data);
            engine.loadProperty(this, "density", data.density);
            if (engine.isNumber(data.limit)) {
                this.limit.radius = data.limit;
            }
            else {
                this.limit.load(data.limit);
            }
        }
    }

    const defaultQuantity = 4, minQuantity = 0, maxQuantity = 1000;
    class AbsorberSplit {
        enable = false;
        quantity = defaultQuantity;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            engine.loadProperty(this, "enable", data.enable);
            const quantity = data.quantity;
            if (engine.isNumber(quantity) && Number.isFinite(quantity)) {
                this.quantity = Math.min(Math.max(Math.trunc(quantity), minQuantity), maxQuantity);
            }
        }
    }

    class Absorber {
        color;
        destroy;
        draggable;
        life;
        name;
        opacity;
        orbits;
        position;
        size;
        split;
        constructor() {
            this.color = new engine.OptionsColor();
            this.color.value = "#000000";
            this.draggable = false;
            this.opacity = 1;
            this.destroy = true;
            this.orbits = false;
            this.life = new AbsorberLife();
            this.size = new AbsorberSize();
            this.split = new AbsorberSplit();
        }
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            if (data.color !== undefined) {
                this.color = engine.OptionsColor.create(this.color, data.color);
            }
            engine.loadProperty(this, "draggable", data.draggable);
            if (data.life !== undefined) {
                this.life.load(data.life);
            }
            this.name = data.name;
            engine.loadProperty(this, "opacity", data.opacity);
            if (data.position !== undefined) {
                this.position = {};
                if (data.position.x !== undefined) {
                    this.position.x = engine.setRangeValue(data.position.x);
                }
                if (data.position.y !== undefined) {
                    this.position.y = engine.setRangeValue(data.position.y);
                }
            }
            if (data.size !== undefined) {
                this.size.load(data.size);
            }
            if (data.split !== undefined) {
                this.split.load(data.split);
            }
            engine.loadProperty(this, "destroy", data.destroy);
            engine.loadProperty(this, "orbits", data.orbits);
        }
    }

    const absorbersMode = "absorbers", absorberSplitMode = "absorber-split";
    class AbsorbersInteractor extends pluginInteractivity.ExternalInteractorBase {
        handleClickMode;
        maxDistance;
        #dragging = false;
        #draggingAbsorber;
        #instancesManager;
        constructor(container, instancesManager) {
            super(container);
            this.maxDistance = 0;
            this.#instancesManager = instancesManager;
            this.#instancesManager.initContainer(container);
            this.handleClickMode = (mode, interactivityData) => {
                const container = this.container, options = container.actualOptions, absorbers = options.interactivity.modes.absorbers, { clickPosition } = interactivityData.mouse;
                if (mode === absorberSplitMode) {
                    if (!clickPosition) {
                        return;
                    }
                    let target, nearestDistanceSq = Infinity;
                    for (const absorber of instancesManager.getArray(container)) {
                        const distanceSq = engine.getDistanceSq(absorber.position, clickPosition);
                        if (absorber.size > 0 && distanceSq < absorber.size * absorber.size && distanceSq < nearestDistanceSq) {
                            target = absorber;
                            nearestDistanceSq = distanceSq;
                        }
                    }
                    if (target?.options.split.enable) {
                        this.#instancesManager.splitAbsorber(container, target);
                    }
                    return;
                }
                if (mode !== absorbersMode || !absorbers) {
                    return;
                }
                if (clickPosition) {
                    const existingAbsorber = instancesManager
                        .getArray(container)
                        .some(t => t.size > 0 && engine.getDistanceSq(t.position, clickPosition) < t.size * t.size);
                    if (existingAbsorber) {
                        return;
                    }
                }
                const absorbersModeOptions = engine.itemFromArray(absorbers) ?? new Absorber();
                void this.#instancesManager.addAbsorber(container, absorbersModeOptions, clickPosition);
            };
        }
        clear() {
        }
        init() {
        }
        interact(interactivityData, _delta) {
            const absorbers = this.#instancesManager.getArray(this.container), mouse = interactivityData.mouse;
            for (const absorber of absorbers) {
                if (!absorber.options.draggable) {
                    continue;
                }
                if (mouse.clicking && mouse.downPosition) {
                    if (!this.#dragging) {
                        if (absorber.size >= 0 &&
                            engine.getDistanceSq(absorber.position, mouse.downPosition) <= absorber.size * absorber.size) {
                            this.#dragging = true;
                            this.#draggingAbsorber = absorber;
                        }
                    }
                }
                else {
                    this.#dragging = false;
                    this.#draggingAbsorber = undefined;
                }
                if (this.#dragging && this.#draggingAbsorber === absorber && mouse.position) {
                    absorber.position.x = mouse.position.x;
                    absorber.position.y = mouse.position.y;
                }
            }
        }
        isEnabled(interactivityData, particle) {
            const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity).events;
            if (!mouse.clicking && this.#dragging) {
                this.#dragging = false;
                this.#draggingAbsorber = undefined;
            }
            if (!particle &&
                mouse.clicking &&
                this.#instancesManager.getArray(container).some(absorber => absorber.options.draggable)) {
                return true;
            }
            if (!mouse.clickPosition || !events.onClick.enable) {
                return false;
            }
            return engine.isInArray(absorbersMode, events.onClick.mode) || engine.isInArray(absorberSplitMode, events.onClick.mode);
        }
        loadModeOptions(options, ...sources) {
            options.absorbers ??= [];
            for (const source of sources) {
                if (!source) {
                    continue;
                }
                if (engine.isArray(source.absorbers)) {
                    for (const absorber of source.absorbers) {
                        const tmp = new Absorber();
                        tmp.load(absorber);
                        options.absorbers.push(tmp);
                    }
                }
                else {
                    const tmp = new Absorber();
                    tmp.load(source.absorbers);
                    options.absorbers.push(tmp);
                }
            }
        }
        reset() {
        }
    }

    const instancesManagers = new WeakMap();
    function getAbsorbersInstancesManager(e) {
        const pluginManager = e.pluginManager;
        let manager = instancesManagers.get(pluginManager);
        if (!manager) {
            manager = Promise.resolve().then(function () { return AbsorbersInstancesManager$1; })
                .then(({ AbsorbersInstancesManager }) => new AbsorbersInstancesManager(pluginManager))
                .catch((error) => {
                instancesManagers.delete(pluginManager);
                throw error;
            });
            instancesManagers.set(pluginManager, manager);
        }
        return manager;
    }

    async function loadAbsorbersInteraction(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register(async (e) => {
            const pluginManager = e.pluginManager, instancesManager = await getAbsorbersInstancesManager(e);
            pluginInteractivity.ensureInteractivityPluginLoaded(e);
            pluginManager.addInteractor?.("externalAbsorbers", container => {
                return Promise.resolve(new AbsorbersInteractor(container, instancesManager));
            });
        });
    }

    class AbsorbersPlugin {
        id = "absorbers";
        #instancesManager;
        constructor(instancesManager) {
            this.#instancesManager = instancesManager;
        }
        async getPlugin(container) {
            const { AbsorbersPluginInstance } = await Promise.resolve().then(function () { return AbsorbersPluginInstance$1; });
            return new AbsorbersPluginInstance(container, this.#instancesManager);
        }
        loadOptions(_container, options, source) {
            if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
                return;
            }
            if (source?.absorbers) {
                options.absorbers = engine.executeOnSingleOrMultiple(source.absorbers, absorber => {
                    const tmp = new Absorber();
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
            if (engine.isArray(absorbers)) {
                return !!absorbers.length;
            }
            else if (absorbers) {
                return true;
            }
            return false;
        }
    }

    async function loadAbsorbersPluginSimple(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register(async (e) => {
            const pluginManager = e.pluginManager, instancesManager = await getAbsorbersInstancesManager(e);
            pluginManager.addPlugin(new AbsorbersPlugin(instancesManager));
        });
    }

    async function loadAbsorbersPlugin(engine) {
        await loadAbsorbersPluginSimple(engine);
        await loadAbsorbersInteraction(engine);
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadAbsorbersPlugin = loadAbsorbersPlugin;

    const defaultIndex = 0, splitMassRatio = 0.9;
    class AbsorbersInstancesManager {
        #containerArrays;
        #pluginManager;
        constructor(pluginManager) {
            this.#pluginManager = pluginManager;
            this.#containerArrays = new Map();
        }
        async addAbsorber(container, options, position) {
            return this.addAbsorbers(container, [{ options, position }]).then(res => res[defaultIndex]);
        }
        async addAbsorbers(container, absorbers) {
            const { AbsorberInstance } = await Promise.resolve().then(function () { return AbsorberInstance$1; }), res = [];
            for (const { options, position } of absorbers) {
                const absorber = new AbsorberInstance(this.#pluginManager, container, options, position), array = this.getArray(container);
                array.push(absorber);
                res.push(absorber);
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
            container.getAbsorber ??= (idxOrName) => {
                const array = this.getArray(container);
                return idxOrName === undefined || engine.isNumber(idxOrName)
                    ? array[idxOrName ?? defaultIndex]
                    : array.find(t => t.name === idxOrName);
            };
            container.addAbsorber ??= (options, position) => {
                return this.addAbsorber(container, options, position);
            };
            container.addAbsorbers ??= (absorbers) => {
                return this.addAbsorbers(container, absorbers);
            };
        }
        removeAbsorber(container, absorber) {
            const index = this.getArray(container).indexOf(absorber), deleteCount = 1;
            if (index >= defaultIndex) {
                this.getArray(container).splice(index, deleteCount);
            }
        }
        splitAbsorber(container, absorber) {
            if (!absorber.options.split.enable) {
                return;
            }
            const { size } = absorber, quantity = absorber.options.split.quantity, position = {
                x: absorber.position.x,
                y: absorber.position.y,
            };
            this.removeAbsorber(container, absorber);
            if (quantity <= defaultIndex) {
                return;
            }
            const particleSize = (size * splitMassRatio) / quantity / container.retina.pixelRatio;
            for (let i = defaultIndex; i < quantity; i++) {
                const angle = engine.getRandom() * engine.doublePI;
                container.particles.addParticle({
                    x: position.x + Math.cos(angle) * size,
                    y: position.y + Math.sin(angle) * size,
                }, { size: { value: particleSize } });
            }
        }
    }

    var AbsorbersInstancesManager$1 = /*#__PURE__*/Object.freeze({
        __proto__: null,
        AbsorbersInstancesManager: AbsorbersInstancesManager
    });

    const maxDegreeAngle = 360;
    class AbsorbersPluginInstance {
        #container;
        #instancesManager;
        constructor(container, instancesManager) {
            this.#container = container;
            this.#instancesManager = instancesManager;
            this.#instancesManager.initContainer(container);
        }
        draw(context) {
            for (const absorber of this.#instancesManager.getArray(this.#container)) {
                absorber.draw(context);
            }
        }
        async init() {
            const absorbers = this.#container.actualOptions.absorbers, promises = engine.executeOnSingleOrMultiple(absorbers, async (absorber) => {
                await this.#instancesManager.addAbsorber(this.#container, absorber);
            });
            if (engine.isArray(promises)) {
                await Promise.all(promises);
            }
            else {
                await promises;
            }
        }
        particleUpdate(particle, delta) {
            const absorbers = this.#instancesManager.getArray(this.#container), orbiting = particle;
            if (!absorbers.length) {
                return;
            }
            const position = orbiting.getPosition(), force = engine.Vector.origin, orbitDriven = absorbers.some(absorber => absorber.orbits);
            for (const absorber of absorbers) {
                force.addTo(absorber.getForce(position));
            }
            const field = orbitDriven ? this.#getOrbitField(absorbers, position) : undefined;
            for (const absorber of absorbers) {
                absorber.attract(orbiting, delta);
                if (particle.destroyed) {
                    return;
                }
            }
            if (orbiting.needsNewPosition) {
                this.#recycleParticle(orbiting);
                return;
            }
            if (field) {
                this.#updateOrbit(orbiting, delta, field, force);
            }
            else {
                orbiting.velocity.addTo(force);
            }
        }
        resize() {
            for (const absorber of this.#instancesManager.getArray(this.#container)) {
                absorber.resize();
            }
        }
        stop() {
            this.#instancesManager.clear(this.#container);
        }
        update(delta) {
            const absorbers = this.#instancesManager.getArray(this.#container);
            for (const absorber of absorbers) {
                absorber.update(delta);
            }
            for (const absorber of absorbers) {
                if (!absorber.shouldSplit()) {
                    continue;
                }
                this.#instancesManager.splitAbsorber(this.#container, absorber);
                break;
            }
        }
        #getOrbitField(absorbers, position) {
            const center = engine.Vector.origin;
            let orbitAttraction = 0, weightedSize = 0;
            for (const absorber of absorbers) {
                if (!absorber.orbits) {
                    continue;
                }
                const absorberPosition = absorber.position, attraction = absorber.getAttraction(position);
                orbitAttraction += attraction;
                center.x += absorberPosition.x * attraction;
                center.y += absorberPosition.y * attraction;
                weightedSize += absorber.size * attraction;
            }
            if (orbitAttraction <= engine.minRadius) {
                return { center, size: engine.minRadius };
            }
            center.x /= orbitAttraction;
            center.y /= orbitAttraction;
            return {
                center,
                size: weightedSize / orbitAttraction,
            };
        }
        #recycleParticle(particle) {
            particle.position.setTo(engine.calcPositionOrRandomFromSize({ size: this.#container.canvas.size }));
            particle.velocity.setTo(particle.initialVelocity);
            particle.absorberOrbit = undefined;
            particle.absorberOrbitDirection = undefined;
            particle.needsNewPosition = false;
        }
        #updateOrbit(particle, delta, field, force) {
            const container = this.#container, { width, height } = container.canvas.size;
            particle.absorberOrbitDirection ??=
                particle.velocity.x >= engine.minVelocity ? engine.RotateDirection.clockwise : engine.RotateDirection.counterClockwise;
            const clockwise = particle.absorberOrbitDirection === engine.RotateDirection.clockwise, mirror = clockwise ? engine.identity : -engine.identity;
            if (particle.absorberOrbit === undefined) {
                const position = particle.getPosition(), offsetX = position.x - field.center.x, offsetY = position.y - field.center.y;
                particle.absorberOrbit = engine.Vector.create(offsetX, mirror * offsetY);
            }
            else if (particle.absorberOrbit.length <= field.size) {
                this.#recycleParticle(particle);
                return;
            }
            const orbitRadius = particle.absorberOrbit.length, orbitAngle = particle.absorberOrbit.angle, cos = Math.cos(orbitAngle), sin = mirror * Math.sin(orbitAngle);
            particle.velocity.setTo(engine.Vector.origin);
            const sizeFactor = particle.options.move.size ? particle.getRadius() / particle.size.max : engine.identity, moveSpeed = particle.retina.moveSpeed * sizeFactor * (delta.factor || engine.identity) * engine.half, orbitX = field.center.x + orbitRadius * cos, orbitY = field.center.y + orbitRadius * sin;
            particle.position.setTo({
                x: engine.clamp(orbitX, engine.minRadius, width),
                y: engine.clamp(orbitY, engine.minRadius, height),
                z: particle.position.z,
            });
            const radial = force.x * cos + force.y * sin, tangential = force.x * -sin + force.y * cos;
            particle.absorberOrbit.length = Math.max(engine.minRadius, orbitRadius + radial);
            particle.absorberOrbit.angle +=
                (moveSpeed + tangential * mirror) * container.retina.reduceFactor * (engine.identity / maxDegreeAngle);
        }
    }

    var AbsorbersPluginInstance$1 = /*#__PURE__*/Object.freeze({
        __proto__: null,
        AbsorbersPluginInstance: AbsorbersPluginInstance
    });

    const absorbFactor = 0.033, minOrbitLength = 0, minMass = 0, minAngle = 0, maxAngle = engine.doublePI, defaultLifeDelay = 0, minLifeCount = 0, defaultSpawnDelay = 0, defaultLifeCount = -1, maxAttractForce = 100;
    class AbsorberInstance {
        color;
        limit;
        mass;
        name;
        opacity;
        options;
        orbits;
        position;
        size;
        #container;
        #currentDuration;
        #currentSpawnDelay;
        #duration;
        #firstSpawn;
        #immortal;
        #initialMass;
        #initialPosition;
        #initialSize;
        #lifeCount;
        #pluginManager;
        #spawnDelay;
        constructor(pluginManager, container, options, position) {
            this.#container = container;
            this.#pluginManager = pluginManager;
            this.#currentDuration = 0;
            this.#currentSpawnDelay = 0;
            this.#initialPosition = position ? engine.Vector.create(position.x, position.y) : undefined;
            if (options instanceof Absorber) {
                this.options = options;
            }
            else {
                this.options = new Absorber();
                this.options.load(options);
            }
            this.name = this.options.name;
            this.opacity = this.options.opacity;
            this.orbits = this.options.orbits;
            this.size = engine.getRangeValue(this.options.size.value) * container.retina.pixelRatio;
            this.mass = this.size * this.options.size.density * container.retina.reduceFactor;
            this.#initialSize = this.size;
            this.#initialMass = this.mass;
            const limit = this.options.size.limit;
            this.limit = {
                radius: limit.radius * container.retina.pixelRatio * container.retina.reduceFactor,
                mass: limit.mass,
            };
            this.color = engine.rangeColorToRgb(this.#pluginManager, this.options.color) ?? {
                b: 0,
                g: 0,
                r: 0,
            };
            this.position = this.#initialPosition?.copy() ?? this.#calcPosition();
            this.#firstSpawn = !this.options.life.wait;
            this.#lifeCount = this.options.life.count ?? defaultLifeCount;
            this.#immortal = this.#lifeCount <= minLifeCount;
            this.#spawnDelay = container.retina.reduceFactor
                ? (engine.getRangeValue(this.options.life.delay ?? defaultLifeDelay) * engine.millisecondsToSeconds) /
                    container.retina.reduceFactor
                : Infinity;
        }
        attract(particle, delta) {
            const container = this.#container, options = this.options, pos = particle.getPosition(), particleRadius = particle.getRadius(), distanceSq = engine.getDistanceSq(this.position, pos), contactRadius = this.size + particleRadius;
            if (contactRadius > 0 && distanceSq < contactRadius * contactRadius) {
                const sizeFactor = particleRadius * absorbFactor * container.retina.pixelRatio * delta.factor, innerRadius = this.size - particleRadius;
                if ((innerRadius > 0 && distanceSq < innerRadius * innerRadius) ||
                    (particle.absorberOrbit !== undefined && particle.absorberOrbit.length < minOrbitLength)) {
                    if (options.destroy) {
                        particle.destroy();
                    }
                    else {
                        particle.needsNewPosition = true;
                    }
                }
                else if (options.destroy) {
                    particle.size.value -= sizeFactor;
                }
                if (this.limit.radius <= engine.minRadius || this.size < this.limit.radius) {
                    this.size += sizeFactor;
                }
                if (this.limit.mass <= minMass || this.mass < this.limit.mass) {
                    this.mass += sizeFactor * this.options.size.density * container.retina.reduceFactor;
                }
            }
        }
        draw(context) {
            context.translate(this.position.x, this.position.y);
            context.beginPath();
            context.arc(engine.originPoint.x, engine.originPoint.y, this.size, minAngle, maxAngle, false);
            context.closePath();
            context.fillStyle = engine.getStyleFromRgb(this.color, this.#container.hdr, this.opacity, this.#container.peakNits, this.#container.hdrMode);
            context.fill();
        }
        getAttraction(point) {
            const effectiveDistanceSq = Math.max(engine.getDistanceSq(this.position, point), this.size * this.size, engine.minRadius * engine.minRadius);
            return Math.min((this.mass / effectiveDistanceSq) * this.#container.retina.reduceFactor, maxAttractForce);
        }
        getForce(point) {
            const force = engine.Vector.create(this.position.x - point.x, this.position.y - point.y);
            force.length = this.getAttraction(point);
            return force;
        }
        resize() {
            const initialPosition = this.#initialPosition;
            this.position =
                initialPosition && engine.isPointInside(initialPosition, this.#container.canvas.size, engine.Vector.origin)
                    ? initialPosition
                    : this.#calcPosition();
        }
        shouldSplit() {
            if (!this.options.split.enable) {
                return false;
            }
            const grown = this.size > this.#initialSize || this.mass > this.#initialMass, radiusLimitReached = this.limit.radius > engine.minRadius && this.size >= this.limit.radius, massLimitReached = this.limit.mass > minMass && this.mass >= this.limit.mass;
            return grown && (radiusLimitReached || massLimitReached);
        }
        update(delta) {
            if (this.#firstSpawn) {
                this.#firstSpawn = false;
                this.#currentSpawnDelay = this.#spawnDelay ?? defaultSpawnDelay;
            }
            if (this.#duration !== undefined) {
                this.#currentDuration += delta.value;
                if (this.#currentDuration >= this.#duration) {
                    if (!this.#immortal) {
                        this.#lifeCount--;
                    }
                    if (this.#lifeCount > minLifeCount || this.#immortal) {
                        this.position = this.#calcPosition();
                        this.#spawnDelay = this.#container.retina.reduceFactor
                            ? (engine.getRangeValue(this.options.life.delay ?? defaultLifeDelay) * engine.millisecondsToSeconds) /
                                this.#container.retina.reduceFactor
                            : Infinity;
                    }
                    this.#currentDuration -= this.#duration;
                    this.#duration = undefined;
                }
            }
            if (this.#spawnDelay !== undefined) {
                this.#currentSpawnDelay += delta.value;
                if (this.#currentSpawnDelay >= this.#spawnDelay) {
                    this.#play();
                    this.#currentSpawnDelay -= this.#spawnDelay;
                    this.#spawnDelay = undefined;
                }
            }
        }
        #calcPosition() {
            const exactPosition = engine.calcPositionOrRandomFromSizeRanged({
                size: this.#container.canvas.size,
                position: this.options.position,
            });
            return engine.Vector.create(exactPosition.x, exactPosition.y);
        }
        #play() {
            if (!((this.#lifeCount > minLifeCount || this.#immortal || !this.options.life.count) &&
                (this.#firstSpawn || this.#currentSpawnDelay >= (this.#spawnDelay ?? defaultSpawnDelay)))) {
                return;
            }
            if (this.#lifeCount > minLifeCount || this.#immortal) {
                this.#prepareToDie();
            }
        }
        #prepareToDie() {
            const duration = this.options.life.duration !== undefined ? engine.getRangeValue(this.options.life.duration) : undefined, minDuration = 0;
            if ((this.#lifeCount > minLifeCount || this.#immortal) && duration !== undefined && duration > minDuration) {
                this.#duration = duration * engine.millisecondsToSeconds;
            }
        }
    }

    var AbsorberInstance$1 = /*#__PURE__*/Object.freeze({
        __proto__: null,
        AbsorberInstance: AbsorberInstance
    });

    exports.Absorber = Absorber;
    exports.AbsorberLife = AbsorberLife;
    exports.AbsorberSize = AbsorberSize;
    exports.AbsorberSizeLimit = AbsorberSizeLimit;
    exports.AbsorberSplit = AbsorberSplit;
    exports.getAbsorbersInstancesManager = getAbsorbersInstancesManager;
    exports.loadAbsorbersPlugin = loadAbsorbersPlugin;

})(g.__tsParticlesInternals.plugins.absorbers = g.__tsParticlesInternals.plugins.absorbers || {}, g.__tsParticlesInternals.plugins.interactivity, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadAbsorbersPlugin: (globalThis.__tsParticlesInternals.plugins.absorbers || {}).loadAbsorbersPlugin });
