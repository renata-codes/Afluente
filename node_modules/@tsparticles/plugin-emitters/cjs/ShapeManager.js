"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShapeManager = void 0;
const shapeGenerators = new Map();
class ShapeManager {
    addShapeGenerator(name, generator) {
        if (!this.getShapeGenerator(name)) {
            shapeGenerators.set(name, generator);
        }
    }
    getShapeGenerator(name) {
        return shapeGenerators.get(name);
    }
    getSupportedShapeGenerators() {
        return shapeGenerators.keys();
    }
}
exports.ShapeManager = ShapeManager;
