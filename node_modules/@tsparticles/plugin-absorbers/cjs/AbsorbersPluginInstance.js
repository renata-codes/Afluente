"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorbersPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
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
        const absorbers = this.#container.actualOptions.absorbers, promises = (0, engine_1.executeOnSingleOrMultiple)(absorbers, async (absorber) => {
            await this.#instancesManager.addAbsorber(this.#container, absorber);
        });
        if ((0, engine_1.isArray)(promises)) {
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
        const position = orbiting.getPosition(), force = engine_1.Vector.origin, orbitDriven = absorbers.some(absorber => absorber.orbits);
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
        const center = engine_1.Vector.origin;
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
        if (orbitAttraction <= engine_1.minRadius) {
            return { center, size: engine_1.minRadius };
        }
        center.x /= orbitAttraction;
        center.y /= orbitAttraction;
        return {
            center,
            size: weightedSize / orbitAttraction,
        };
    }
    #recycleParticle(particle) {
        particle.position.setTo((0, engine_1.calcPositionOrRandomFromSize)({ size: this.#container.canvas.size }));
        particle.velocity.setTo(particle.initialVelocity);
        particle.absorberOrbit = undefined;
        particle.absorberOrbitDirection = undefined;
        particle.needsNewPosition = false;
    }
    #updateOrbit(particle, delta, field, force) {
        const container = this.#container, { width, height } = container.canvas.size;
        particle.absorberOrbitDirection ??=
            particle.velocity.x >= engine_1.minVelocity ? engine_1.RotateDirection.clockwise : engine_1.RotateDirection.counterClockwise;
        const clockwise = particle.absorberOrbitDirection === engine_1.RotateDirection.clockwise, mirror = clockwise ? engine_1.identity : -engine_1.identity;
        if (particle.absorberOrbit === undefined) {
            const position = particle.getPosition(), offsetX = position.x - field.center.x, offsetY = position.y - field.center.y;
            particle.absorberOrbit = engine_1.Vector.create(offsetX, mirror * offsetY);
        }
        else if (particle.absorberOrbit.length <= field.size) {
            this.#recycleParticle(particle);
            return;
        }
        const orbitRadius = particle.absorberOrbit.length, orbitAngle = particle.absorberOrbit.angle, cos = Math.cos(orbitAngle), sin = mirror * Math.sin(orbitAngle);
        particle.velocity.setTo(engine_1.Vector.origin);
        const sizeFactor = particle.options.move.size ? particle.getRadius() / particle.size.max : engine_1.identity, moveSpeed = particle.retina.moveSpeed * sizeFactor * (delta.factor || engine_1.identity) * engine_1.half, orbitX = field.center.x + orbitRadius * cos, orbitY = field.center.y + orbitRadius * sin;
        particle.position.setTo({
            x: (0, engine_1.clamp)(orbitX, engine_1.minRadius, width),
            y: (0, engine_1.clamp)(orbitY, engine_1.minRadius, height),
            z: particle.position.z,
        });
        const radial = force.x * cos + force.y * sin, tangential = force.x * -sin + force.y * cos;
        particle.absorberOrbit.length = Math.max(engine_1.minRadius, orbitRadius + radial);
        particle.absorberOrbit.angle +=
            (moveSpeed + tangential * mirror) * container.retina.reduceFactor * (engine_1.identity / maxDegreeAngle);
    }
}
exports.AbsorbersPluginInstance = AbsorbersPluginInstance;
