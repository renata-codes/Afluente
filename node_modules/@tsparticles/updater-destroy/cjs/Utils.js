"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.split = split;
const engine_1 = require("@tsparticles/engine");
const defaultOffset = 0, minDestroySize = 0.5, defaultSplitCount = 0, increment = 1, unbreakableTime = 500, minSplitCount = 0, minHue = 0, hueRange = 360, minSaturation = 0, maxSaturation = 100, minLightness = 0, maxLightness = 100;
function createParentColor(parentColor) {
    return engine_1.AnimatableColor.create(undefined, {
        value: {
            hsl: parentColor,
        },
    });
}
function createOffsetColor(parentColor, offset) {
    const offsetH = (0, engine_1.getRangeValue)(offset.h ?? defaultOffset), offsetS = (0, engine_1.getRangeValue)(offset.s ?? defaultOffset), offsetL = (0, engine_1.getRangeValue)(offset.l ?? defaultOffset), h = (parentColor.h + offsetH) % hueRange, s = Math.max(minSaturation, Math.min(maxSaturation, parentColor.s + offsetS)), l = Math.max(minLightness, Math.min(maxLightness, parentColor.l + offsetL));
    return engine_1.AnimatableColor.create(undefined, {
        value: {
            hsl: {
                h: h < minHue ? h + hueRange : h,
                s,
                l,
            },
        },
    });
}
function resolveSplitColor(offset, splitColor, splitParticlesColor, parentColor) {
    if (offset && parentColor) {
        return createOffsetColor(parentColor, offset);
    }
    if (splitColor) {
        return engine_1.AnimatableColor.create(undefined, splitColor);
    }
    if (splitParticlesColor) {
        return engine_1.AnimatableColor.create(undefined, splitParticlesColor);
    }
    return parentColor ? createParentColor(parentColor) : undefined;
}
function addSplitParticle(pluginManager, container, parent, splitParticlesOptions) {
    const destroyOptions = parent.options.destroy;
    if (!destroyOptions) {
        return;
    }
    const splitOptions = destroyOptions.split, splitParticleOptions = (0, engine_1.loadParticlesOptions)(pluginManager, container, parent.options), splitFillColor = (0, engine_1.itemFromSingleOrMultiple)(splitOptions.fillColor), splitStrokeColor = (0, engine_1.itemFromSingleOrMultiple)(splitOptions.strokeColor), parentFillColor = parent.getFillColor(), parentStrokeColor = parent.getStrokeColor();
    splitParticleOptions.move.load({
        center: {
            x: parent.position.x,
            y: parent.position.y,
            mode: engine_1.PixelMode.precise,
        },
    });
    const factor = engine_1.identity / (0, engine_1.getRangeValue)(splitOptions.factor.value), sizeOptions = splitParticleOptions["size"];
    if (sizeOptions) {
        if ((0, engine_1.isNumber)(sizeOptions.value)) {
            sizeOptions.value *= factor;
        }
        else {
            sizeOptions.value.min *= factor;
            sizeOptions.value.max *= factor;
        }
    }
    splitParticleOptions.load(splitParticlesOptions);
    const splitParticlePaintOptions = (0, engine_1.itemFromSingleOrMultiple)(splitParticleOptions.paint), splitParticleFillOptions = splitParticlePaintOptions?.fill, splitParticleStrokeOptions = splitParticlePaintOptions?.stroke, fillColor = resolveSplitColor(splitOptions.fillColorOffset, splitFillColor, splitParticleFillOptions?.color, parentFillColor), strokeColor = resolveSplitColor(splitOptions.strokeColorOffset, splitStrokeColor, splitParticleStrokeOptions?.color, parentStrokeColor);
    if (fillColor && splitParticleFillOptions) {
        splitParticleFillOptions.color = fillColor;
    }
    if (strokeColor && splitParticleStrokeOptions) {
        splitParticleStrokeOptions.color = strokeColor;
    }
    const offset = splitOptions.sizeOffset ? (0, engine_1.setRangeValue)(-parent.size.value, parent.size.value) : defaultOffset, position = {
        x: parent.position.x + (0, engine_1.randomInRangeValue)(offset),
        y: parent.position.y + (0, engine_1.randomInRangeValue)(offset),
    };
    return container.particles.addParticle(position, splitParticleOptions, parent.group, (particle) => {
        if (particle.size.value < minDestroySize) {
            return false;
        }
        particle.velocity.length = (0, engine_1.randomInRangeValue)((0, engine_1.setRangeValue)(parent.velocity.length, particle.velocity.length));
        particle.splitCount = (parent.splitCount ?? defaultSplitCount) + increment;
        particle.unbreakable = true;
        particle.unbreakableUntil = performance.now() + unbreakableTime;
        return true;
    });
}
function split(pluginManager, container, particle) {
    const destroyOptions = particle.options.destroy;
    if (!destroyOptions) {
        return;
    }
    const splitOptions = destroyOptions.split;
    if (splitOptions.count >= minSplitCount) {
        if (particle.splitCount === undefined || particle.splitCount > splitOptions.count) {
            return;
        }
        particle.splitCount++;
    }
    const rate = (0, engine_1.getRangeValue)(splitOptions.rate.value), particlesSplitOptions = (0, engine_1.itemFromSingleOrMultiple)(splitOptions.particles);
    for (let i = 0; i < rate; i++) {
        addSplitParticle(pluginManager, container, particle, particlesSplitOptions);
    }
}
