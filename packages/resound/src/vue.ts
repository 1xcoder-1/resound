import {
	type ObjectDirective,
	onBeforeUnmount,
	onMounted,
	type Ref,
	ref,
	unref,
	watch,
} from "vue";
import { attach, bind, type SoundParam } from "./core/bind.js";
import { play, start } from "./core/engine.js";
import { getTheme, setTheme } from "./core/registry.js";
import type { Cue, CueName, Handle, PlayOptions, Theme } from "./core/types.js";

type MaybeRef<T> = T | Ref<T>;

const attached = new WeakMap<Element, ReturnType<typeof attach>>();

export const vSound: ObjectDirective<Element, SoundParam | undefined> = {
	mounted(element, binding) {
		attached.set(element, attach(element, binding.value ?? "tap"));
	},
	updated(element, binding) {
		attached.get(element)?.update(binding.value ?? "tap");
	},
	unmounted(element) {
		attached.get(element)?.destroy();
		attached.delete(element);
	},
};

export function useSound(
	cue: MaybeRef<CueName | Cue>,
	options?: MaybeRef<PlayOptions | undefined>,
): (overrides?: PlayOptions) => Handle {
	return (overrides) => play(unref(cue), { ...unref(options), ...overrides });
}

export function useHold(
	cue: MaybeRef<CueName | Cue>,
	options?: MaybeRef<PlayOptions | undefined>,
): { start: (overrides?: PlayOptions) => void; release: () => void } {
	let handle: Handle | null = null;
	const release = () => {
		handle?.release();
		handle = null;
	};
	onBeforeUnmount(release);
	return {
		start(overrides) {
			handle?.release();
			handle = start(unref(cue), { ...unref(options), ...overrides });
		},
		release,
	};
}

export function useBind(root?: Ref<Element | null | undefined>): void {
	let teardown: (() => void) | undefined;
	onMounted(() => {
		const element = root ? (unref(root) ?? undefined) : undefined;
		if (root && !element) return;
		teardown = bind(element);
	});
	onBeforeUnmount(() => {
		teardown?.();
	});
}

export function useTheme(theme: MaybeRef<string | Theme>): void {
	const previous = getTheme().name;
	watch(
		() => unref(theme),
		(value) => {
			setTheme(value);
		},
		{ immediate: true },
	);
	onBeforeUnmount(() => {
		setTheme(previous);
	});
}

export type { SoundParam, Theme };
