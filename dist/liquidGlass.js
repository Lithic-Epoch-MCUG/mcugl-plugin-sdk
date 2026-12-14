/**
 * Host-provided `liquid-rust` GPU (WebGPU/WASM) Liquid Glass client.
 *
 * MCUGL Launcher bundles the compiled `liquid-rust` WebGPU runtime and serves it
 * over the `mcugl-host://` protocol, injecting `window.__MCUGL_LIQUID_GLASS__`
 * into both the official frontend and third-party `.mcuglf` frontpacks.
 */
function globalHolder() {
    return globalThis;
}
/** Returns the host-injected `liquid-rust` runtime descriptor, or `null` if unavailable. */
export function liquidGlassRuntime() {
    const info = globalHolder().__MCUGL_LIQUID_GLASS__;
    if (!info || typeof info.moduleUrl !== "string" || typeof info.wasmUrl !== "string") {
        return null;
    }
    return info;
}
/** Returns true when the current WebView/browser exposes WebGPU (`navigator.gpu`). */
export function isWebGpuAvailable() {
    return typeof navigator !== "undefined" && "gpu" in navigator && Boolean(navigator.gpu);
}
/**
 * Returns true when both the host `liquid-rust` runtime and WebGPU are available.
 * Pass `runtime` if loading from a custom URL outside MCUGL Launcher.
 */
export function isLiquidGlassAvailable(runtime) {
    if (!isWebGpuAvailable())
        return false;
    if (runtime?.moduleUrl && runtime?.wasmUrl)
        return true;
    return liquidGlassRuntime() !== null;
}
const loadedModules = new Map();
/**
 * Dynamically imports and initializes the host-provided `liquid-rust` WASM runtime.
 * Results are cached per `(moduleUrl, wasmUrl)` pair.
 */
export async function loadLiquidGlassEngine(runtimeOverride) {
    if (!isWebGpuAvailable()) {
        throw new Error("WebGPU is not available in this browser/WebView environment.");
    }
    const host = liquidGlassRuntime();
    const moduleUrl = runtimeOverride?.moduleUrl ?? host?.moduleUrl;
    const wasmUrl = runtimeOverride?.wasmUrl ?? host?.wasmUrl;
    if (!moduleUrl || !wasmUrl) {
        throw new Error("MCUGL Liquid Glass host runtime is not available: open this frontend inside MCUGL Launcher or pass runtime URLs.");
    }
    const cacheKey = `${moduleUrl}|${wasmUrl}`;
    const existing = loadedModules.get(cacheKey);
    if (existing)
        return existing;
    const loading = (async () => {
        // Use Function-wrapped dynamic import so bundlers (Vite/Rollup) do not attempt to statically resolve host URLs.
        const dynamicImport = new Function("url", "return import(url);");
        const mod = await dynamicImport(moduleUrl);
        if (typeof mod.default !== "function" || !mod.LiquidGlass) {
            throw new Error(`Invalid liquid-rust runtime module loaded from ${moduleUrl}`);
        }
        await mod.default(wasmUrl);
        return mod;
    })();
    loadedModules.set(cacheKey, loading);
    try {
        return await loading;
    }
    catch (error) {
        loadedModules.delete(cacheKey);
        throw error;
    }
}
/**
 * Managed `liquid-rust` GPU surface with on-demand `requestAnimationFrame` scheduling.
 * Stops requesting animation frames automatically once all springs settle.
 */
export class LiquidGlassSurface {
    raw;
    rafId = null;
    lastTime = 0;
    disposed = false;
    appearanceState = {
        transparency: 0.5,
        dark: false,
        reduceTransparency: false,
        increaseContrast: false,
        reduceMotion: false,
        adaptToContent: true,
    };
    constructor(raw) {
        this.raw = raw;
    }
    get isDisposed() {
        return this.disposed;
    }
    /** Schedules a GPU render frame (coalesced via `requestAnimationFrame`). */
    requestRender() {
        if (this.disposed || this.rafId !== null)
            return;
        if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
            this.raw.frame(1 / 60);
            return;
        }
        this.lastTime = performance.now();
        this.rafId = window.requestAnimationFrame(this.tick);
    }
    tick = (now) => {
        this.rafId = null;
        if (this.disposed)
            return;
        const rawDt = (now - this.lastTime) / 1000;
        const dt = Number.isFinite(rawDt) ? Math.min(Math.max(rawDt, 0), 0.1) : 1 / 60;
        this.lastTime = now;
        const animating = this.raw.frame(dt);
        if (animating && !this.disposed) {
            this.rafId = window.requestAnimationFrame(this.tick);
        }
    };
    resize(width, height, scale, background) {
        if (this.disposed)
            return;
        this.raw.resize(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)), scale, background);
        this.requestRender();
    }
    updateContent(background) {
        if (this.disposed)
            return;
        this.raw.updateContent(background);
        this.requestRender();
    }
    addContainer(spacing, z = 0) {
        if (this.disposed)
            return -1;
        const id = this.raw.addContainer(spacing, z);
        this.requestRender();
        return id;
    }
    setContainerSpacing(container, spacing) {
        if (this.disposed)
            return;
        this.raw.setContainerSpacing(container, spacing);
        this.requestRender();
    }
    setPhysics(on) {
        if (this.disposed)
            return;
        this.raw.setPhysics(on);
        this.requestRender();
    }
    setGlassOnGlass(on) {
        if (this.disposed)
            return;
        this.raw.setGlassOnGlass(on);
        this.requestRender();
    }
    add(options) {
        if (this.disposed)
            return -1;
        const id = this.raw.add(options.x, options.y, options.width, options.height, options.radius ?? -1, options.material ?? "regular", options.tint ?? 0x007aff, options.interactive ?? false, options.lens ?? false, options.container ?? -1, options.z ?? 0);
        this.requestRender();
        return id;
    }
    expandFrom(source, options) {
        if (this.disposed)
            return -1;
        const id = this.raw.expandFrom(source, options.x, options.y, options.width, options.height, options.radius ?? -1, options.material ?? "regular", options.tint ?? 0x007aff);
        this.requestRender();
        return id;
    }
    collapseInto(id, target) {
        if (this.disposed)
            return;
        this.raw.collapseInto(id, target);
        this.requestRender();
    }
    morphFrom(source, options) {
        if (this.disposed)
            return -1;
        const id = this.raw.morphFrom(source, options.x, options.y, options.width, options.height, options.radius ?? -1, options.material ?? "regular", options.tint ?? 0x007aff, options.z ?? 1);
        this.requestRender();
        return id;
    }
    shrinkInto(id, target) {
        if (this.disposed)
            return;
        this.raw.shrinkInto(id, target);
        this.requestRender();
    }
    setFrame(id, rect) {
        if (this.disposed)
            return;
        this.raw.setFrame(id, rect.x, rect.y, rect.width, rect.height);
        this.requestRender();
    }
    place(id, rect) {
        if (this.disposed)
            return;
        this.raw.place(id, rect.x, rect.y, rect.width, rect.height);
        this.requestRender();
    }
    setMaterial(id, material, tint = 0x007aff, duration = 0) {
        if (this.disposed)
            return;
        this.raw.setMaterial(id, material, tint, duration);
        this.requestRender();
    }
    remove(id) {
        if (this.disposed)
            return;
        this.raw.remove(id);
        this.requestRender();
    }
    clear() {
        if (this.disposed)
            return;
        this.raw.clear();
        this.requestRender();
    }
    pointerDown(x, y) {
        if (this.disposed)
            return -1;
        const hit = this.raw.pointerDown(x, y);
        this.requestRender();
        return hit;
    }
    pointerMove(x, y) {
        if (this.disposed)
            return;
        this.raw.pointerMove(x, y);
        this.requestRender();
    }
    pointerUp() {
        if (this.disposed)
            return;
        this.raw.pointerUp();
        this.requestRender();
    }
    setAppearance(patch) {
        if (this.disposed)
            return;
        this.appearanceState = { ...this.appearanceState, ...patch };
        const a = this.appearanceState;
        this.raw.setAppearance(a.transparency, a.dark, a.reduceTransparency, a.increaseContrast, a.reduceMotion, a.adaptToContent);
        this.requestRender();
    }
    setLightAngle(degrees) {
        if (this.disposed)
            return;
        this.raw.setLightAngle(degrees);
        this.requestRender();
    }
    dispose() {
        if (this.disposed)
            return;
        this.disposed = true;
        if (this.rafId !== null && typeof window !== "undefined") {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.raw.free?.();
    }
}
/** Creates a managed `liquid-rust` GPU surface attached to `canvas`. */
export async function createLiquidGlassSurface(options) {
    const mod = await loadLiquidGlassEngine(options.runtime);
    const scale = options.scale ??
        (typeof window !== "undefined" && Number.isFinite(window.devicePixelRatio)
            ? window.devicePixelRatio
            : 1);
    const raw = await mod.LiquidGlass.create(options.canvas, options.background, scale);
    const surface = new LiquidGlassSurface(raw);
    if (options.physics !== undefined)
        surface.setPhysics(options.physics);
    if (options.glassOnGlass !== undefined)
        surface.setGlassOnGlass(options.glassOnGlass);
    if (options.appearance)
        surface.setAppearance(options.appearance);
    surface.requestRender();
    return surface;
}
/**
 * Helper that rasterizes an image URL (with CSS `background-size: cover` framing)
 * or a solid CSS color into a device-pixel `ImageBitmap` ready for `liquid-rust`.
 */
export async function renderBackgroundToBitmap(source, width, height) {
    const targetW = Math.max(1, Math.round(width));
    const targetH = Math.max(1, Math.round(height));
    const offscreen = document.createElement("canvas");
    offscreen.width = targetW;
    offscreen.height = targetH;
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
        throw new Error("2D canvas context is unavailable for background rasterization.");
    }
    if (source.kind === "solid") {
        ctx.fillStyle = source.color;
        ctx.fillRect(0, 0, targetW, targetH);
        return createImageBitmap(offscreen);
    }
    const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.crossOrigin = "anonymous";
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(`Failed to load background image: ${source.url}`));
        el.src = source.url;
    });
    const iw = img.naturalWidth || img.width || targetW;
    const ih = img.naturalHeight || img.height || targetH;
    const scale = Math.max(targetW / iw, targetH / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (targetW - drawW) / 2;
    const dy = (targetH - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
    return createImageBitmap(offscreen);
}
