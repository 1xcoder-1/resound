import { attach, type SoundParam } from "./core/bind.js";
import { play, start } from "./core/engine.js";
import type { Cue, CueName, Handle, PlayOptions } from "./core/types.js";

export function sound(
	node: Element,
	param: SoundParam = "tap",
): { update(param: SoundParam): void; destroy(): void } {
	return attach(node, param);
}

export function hold(
	node: HTMLElement,
	param: CueName | ({ cue: CueName | Cue } & PlayOptions) = "loading",
): {
	update(param: CueName | ({ cue: CueName | Cue } & PlayOptions)): void;
	destroy(): void;
} {
	let current = param;
	let handle: Handle | null = null;
	const isDisabled = () =>
		node.matches(":disabled") ||
		node.closest('[aria-disabled="true"]') !== null;
	const resolve = () =>
		typeof current === "string"
			? { cue: current, options: {} }
			: (({ cue, ...options }) => ({ cue, options }))(current);
	const down = () => {
		if (isDisabled()) return;
		handle?.release();
		const { cue, options } = resolve();
		handle = start(cue, options);
		node.setAttribute("aria-pressed", "true");
	};
	const up = () => {
		handle?.release();
		handle = null;
		node.setAttribute("aria-pressed", "false");
	};
	const keydown = (event: KeyboardEvent) => {
		if (event.repeat || isDisabled()) return;
		if (event.key === " " || event.key === "Enter") {
			event.preventDefault();
			down();
		}
	};
	const keyup = (event: KeyboardEvent) => {
		if (event.key === " " || event.key === "Enter") {
			event.preventDefault();
			up();
		}
	};
	node.addEventListener("pointerdown", down);
	for (const type of ["pointerup", "pointercancel", "pointerleave", "blur"])
		node.addEventListener(type, up);
	node.addEventListener("keydown", keydown as EventListener);
	node.addEventListener("keyup", keyup as EventListener);
	return {
		update(next) {
			current = next;
		},
		destroy() {
			up();
			node.removeEventListener("pointerdown", down);
			for (const type of ["pointerup", "pointercancel", "pointerleave", "blur"])
				node.removeEventListener(type, up);
			node.removeEventListener("keydown", keydown as EventListener);
			node.removeEventListener("keyup", keyup as EventListener);
			node.removeAttribute("aria-pressed");
		},
	};
}

export { play, type SoundParam };
