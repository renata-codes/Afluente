(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Emitters Shape v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.plugins = g.__tsParticlesInternals.plugins || {};
g.__tsParticlesInternals.plugins.emittersShapes = g.__tsParticlesInternals.plugins.emittersShapes || {};
(function (exports, pluginEmitters, engine) {
    'use strict';

    class EmittersCircleShape extends pluginEmitters.EmitterShapeBase {
        constructor(position, size, fill, options) {
            super(position, size, fill, options);
        }
        draw(context) {
            const position = this.position, size = this.size, rotation = 0, startAngle = 0, endAngle = engine.doublePI;
            context.ellipse(position.x, position.y, size.width * engine.half, size.height * engine.half, rotation, startAngle, endAngle);
        }
        async init() {
        }
        randomPosition() {
            const size = this.size, fill = this.fill, position = this.position, generateTheta = (x, y) => {
                const u = engine.getRandom() * engine.quarter, theta = Math.atan((y / x) * Math.tan(engine.doublePI * u)), v = engine.getRandom();
                if (v < engine.quarter) {
                    return theta;
                }
                else if (v < engine.double * engine.quarter) {
                    return Math.PI - theta;
                }
                else if (v < engine.double * engine.quarter + engine.quarter) {
                    return Math.PI + theta;
                }
                else {
                    return -theta;
                }
            }, radius = (x, y, theta) => (x * y) / Math.sqrt((y * Math.cos(theta)) ** engine.squareExp + (x * Math.sin(theta)) ** engine.squareExp), [a, b] = [size.width * engine.half, size.height * engine.half], randomTheta = generateTheta(a, b), maxRadius = radius(a, b, randomTheta), randomRadius = fill ? maxRadius * Math.sqrt(engine.getRandom()) : maxRadius;
            return {
                position: {
                    x: position.x + randomRadius * Math.cos(randomTheta),
                    y: position.y + randomRadius * Math.sin(randomTheta),
                },
            };
        }
    }

    class EmittersCircleShapeGenerator {
        generate(_container, position, size, fill, options) {
            return new EmittersCircleShape(position, size, fill, options);
        }
    }

    async function loadEmittersShapeCircle(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register((e) => {
            pluginEmitters.ensureEmittersPluginLoaded(e);
            e.pluginManager.addEmitterShapeGenerator?.("circle", new EmittersCircleShapeGenerator());
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadEmittersShapeCircle = loadEmittersShapeCircle;

    exports.loadEmittersShapeCircle = loadEmittersShapeCircle;

})(g.__tsParticlesInternals.plugins.emittersShapes.circle = g.__tsParticlesInternals.plugins.emittersShapes.circle || {}, g.__tsParticlesInternals.plugins.emitters, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadEmittersShapeCircle: (globalThis.__tsParticlesInternals.plugins.emittersShapes.circle || {}).loadEmittersShapeCircle });
