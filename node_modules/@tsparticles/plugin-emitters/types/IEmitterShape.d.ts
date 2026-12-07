import type { ICoordinates, IDimension } from "@tsparticles/engine";
import type { IRandomPositionData } from "./IRandomPositionData.js";
export interface IEmitterShape {
    draw?(context: OffscreenCanvasRenderingContext2D): void;
    init(): Promise<void>;
    randomPosition(): IRandomPositionData | null;
    resize(position: ICoordinates, size: IDimension): void;
}
