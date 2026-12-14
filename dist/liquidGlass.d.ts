/**
 * Host-provided `liquid-rust` GPU (WebGPU/WASM) Liquid Glass client.
 *
 * MCUGL Launcher bundles the compiled `liquid-rust` WebGPU runtime and serves it
 * over the `mcugl-host://` protocol, injecting `window.__MCUGL_LIQUID_GLASS__`
 * into both the official frontend and third-party `.mcuglf` frontpacks.
 */
export type LiquidGlassMaterial = "regular" | "clear" | "clear-bar" | "tinted" | "identity";
/** Descriptor injected by the launcher host into `window.__MCUGL_LIQUID_GLASS__`. */
export interface LiquidGlassRuntimeInfo {
    engine: "liquid-rust" | string;
    version: string;
    backend: "webgpu" | string;
    moduleUrl: string;
    wasmUrl: string;
}
export interface LiquidGlassRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface LiquidGlassAppearance {
    /** 0 = ultra clear, 0.5 = default, 1 = fully tinted. */
    transparency?: number;
    dark?: boolean;
    reduceTransparency?: boolean;
    increaseContrast?: boolean;
    reduceMotion?: boolean;
    /** Whether small glass widgets flip light/dark with underlying content. */
    adaptToContent?: boolean;
}
export interface LiquidGlassAddOptions extends LiquidGlassRect {
    /** Corner radius in CSS pixels. Negative values (default `-1`) produce a capsule. */
    radius?: number;
    material?: LiquidGlassMaterial;
    /** 0xRRGGBB tint color (used when `material === "tinted"`). */
    tint?: number;
    interactive?: boolean;
    lens?: boolean;
    /** Container handle from `addContainer()`, or `-1` for none. */
    container?: number;
    z?: number;
}
export interface LiquidGlassMorphOptions extends LiquidGlassRect {
    radius?: number;
    material?: LiquidGlassMaterial;
    tint?: number;
    z?: number;
}
/** Raw wasm-bindgen `LiquidGlass` instance exposed by the host runtime. */
export interface RawLiquidGlassInstance {
    resize(width: number, height: number, scale: number, background?: ImageBitmap): void;
    updateContent(background: ImageBitmap): void;
    addContainer(spacing: number, z: number): number;
    setContainerSpacing(container: number, spacing: number): void;
    setPhysics(on: boolean): void;
    setGlassOnGlass(on: boolean): void;
    add(x: number, y: number, w: number, h: number, radius: number, material: string, tint: number, interactive: boolean, lens: boolean, container: number, z: number): number;
    expandFrom(source: number, x: number, y: number, w: number, h: number, radius: number, material: string, tint: number): number;
    collapseInto(id: number, target: number): void;
    morphFrom(source: number, x: number, y: number, w: number, h: number, radius: number, material: string, tint: number, z: number): number;
    shrinkInto(id: number, target: number): void;
    setFrame(id: number, x: number, y: number, w: number, h: number): void;
    place(id: number, x: number, y: number, w: number, h: number): void;
    setMaterial(id: number, material: string, tint: number, duration: number): void;
    remove(id: number): void;
    clear(): void;
    pointerDown(x: number, y: number): number;
    pointerMove(x: number, y: number): void;
    pointerUp(): void;
    setAppearance(transparency: number, dark: boolean, reduceTransparency: boolean, increaseContrast: boolean, reduceMotion: boolean, adaptToContent: boolean): void;
    setLightAngle(degrees: number): void;
    frame(dt: number): boolean;
    free?: () => void;
}
export interface LiquidGlassWasmModule {
    default(moduleOrPath?: string | URL | Response | BufferSource | WebAssembly.Module): Promise<unknown>;
    LiquidGlass: {
        create(canvas: HTMLCanvasElement, background: ImageBitmap, scale: number): Promise<RawLiquidGlassInstance>;
    };
}
export interface LiquidGlassSurfaceOptions {
    canvas: HTMLCanvasElement;
    background: ImageBitmap;
    /** Device pixel ratio; defaults to `window.devicePixelRatio || 1`. */
    scale?: number;
    appearance?: LiquidGlassAppearance;
    physics?: boolean;
    glassOnGlass?: boolean;
    /** Optional runtime override (useful for browser dev/demo outside the desktop host). */
    runtime?: Partial<LiquidGlassRuntimeInfo>;
}
/** Returns the host-injected `liquid-rust` runtime descriptor, or `null` if unavailable. */
export declare function liquidGlassRuntime(): LiquidGlassRuntimeInfo | null;
/** Returns true when the current WebView/browser exposes WebGPU (`navigator.gpu`). */
export declare function isWebGpuAvailable(): boolean;
/**
 * Returns true when both the host `liquid-rust` runtime and WebGPU are available.
 * Pass `runtime` if loading from a custom URL outside MCUGL Launcher.
 */
export declare function isLiquidGlassAvailable(runtime?: Partial<LiquidGlassRuntimeInfo>): boolean;
/**
 * Dynamically imports and initializes the host-provided `liquid-rust` WASM runtime.
 * Results are cached per `(moduleUrl, wasmUrl)` pair.
 */
export declare function loadLiquidGlassEngine(runtimeOverride?: Partial<LiquidGlassRuntimeInfo>): Promise<LiquidGlassWasmModule>;
/**
 * Managed `liquid-rust` GPU surface with on-demand `requestAnimationFrame` scheduling.
 * Stops requesting animation frames automatically once all springs settle.
 */
export declare class LiquidGlassSurface {
    private readonly raw;
    private rafId;
    private lastTime;
    private disposed;
    private appearanceState;
    constructor(raw: RawLiquidGlassInstance);
    get isDisposed(): boolean;
    /** Schedules a GPU render frame (coalesced via `requestAnimationFrame`). */
    requestRender(): void;
    private readonly tick;
    resize(width: number, height: number, scale: number, background?: ImageBitmap): void;
    updateContent(background: ImageBitmap): void;
    addContainer(spacing: number, z?: number): number;
    setContainerSpacing(container: number, spacing: number): void;
    setPhysics(on: boolean): void;
    setGlassOnGlass(on: boolean): void;
    add(options: LiquidGlassAddOptions): number;
    expandFrom(source: number, options: LiquidGlassMorphOptions): number;
    collapseInto(id: number, target: number): void;
    morphFrom(source: number, options: LiquidGlassMorphOptions): number;
    shrinkInto(id: number, target: number): void;
    setFrame(id: number, rect: LiquidGlassRect): void;
    place(id: number, rect: LiquidGlassRect): void;
    setMaterial(id: number, material: LiquidGlassMaterial, tint?: number, duration?: number): void;
    remove(id: number): void;
    clear(): void;
    pointerDown(x: number, y: number): number;
    pointerMove(x: number, y: number): void;
    pointerUp(): void;
    setAppearance(patch: LiquidGlassAppearance): void;
    setLightAngle(degrees: number): void;
    dispose(): void;
}
/** Creates a managed `liquid-rust` GPU surface attached to `canvas`. */
export declare function createLiquidGlassSurface(options: LiquidGlassSurfaceOptions): Promise<LiquidGlassSurface>;
export type LiquidGlassBackgroundSource = {
    kind: "image";
    url: string;
} | {
    kind: "solid";
    color: string;
};
/**
 * Helper that rasterizes an image URL (with CSS `background-size: cover` framing)
 * or a solid CSS color into a device-pixel `ImageBitmap` ready for `liquid-rust`.
 */
export declare function renderBackgroundToBitmap(source: LiquidGlassBackgroundSource, width: number, height: number): Promise<ImageBitmap>;
