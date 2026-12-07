import { type IOptionLoader, type RecursivePartial } from "@tsparticles/engine";
import type { IAbsorberSplit } from "../Interfaces/IAbsorberSplit.js";
export declare class AbsorberSplit implements IAbsorberSplit, IOptionLoader<IAbsorberSplit> {
    enable: boolean;
    quantity: number;
    load(data?: RecursivePartial<IAbsorberSplit>): void;
}
