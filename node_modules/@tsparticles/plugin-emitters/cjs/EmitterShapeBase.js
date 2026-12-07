"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmitterShapeBase = void 0;
class EmitterShapeBase {
    fill;
    options;
    position;
    size;
    constructor(position, size, fill, options) {
        this.position = position;
        this.size = size;
        this.fill = fill;
        this.options = options;
    }
    draw(_context) {
    }
    resize(position, size) {
        this.position = position;
        this.size = size;
    }
}
exports.EmitterShapeBase = EmitterShapeBase;
