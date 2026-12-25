import { type Kernel } from "./client.js";
import { type KernelCommand } from "./methods.js";
/** Canonical declarative permissions accepted in `plugin.json` `contributes.extension.permissions`. */
export declare const PLUGIN_PERMISSIONS: readonly ["kernel:read", "kernel:write", "kernel:launch", "ui:page", "ui:widget", "ui:notify", "ui:navigate", "storage", "hooks"];
export type BuiltinPluginPermission = (typeof PLUGIN_PERMISSIONS)[number];
export type PluginPermission = BuiltinPluginPermission | `command:${KernelCommand}`;
export type KernelPermissionCategory = "kernel:read" | "kernel:write" | "kernel:launch";
/**
 * Returns the category permission required to call `command` from a plugin extension,
 * or `null` if the command is host-privileged and never exposed to extensions.
 */
export declare function requiredPermissionForCommand(command: string): KernelPermissionCategory | null;
/** Checks whether a plugin extension holding `permissions` is allowed to invoke `command`. */
export declare function isCommandPermitted(command: string, permissions: readonly string[]): boolean;
/**
 * Wraps a `Kernel` instance with declarative permission checks for a plugin extension.
 * Host-privileged commands are always blocked; `transport` is also wrapped so callers
 * cannot bypass the guard via `kernel.transport.invoke(...)`.
 */
export declare function createScopedKernel(kernel: Kernel, permissions: readonly string[]): Kernel;
