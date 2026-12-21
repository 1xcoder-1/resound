"use client";

import { type RefObject, useCallback, useEffect, useRef } from "react";
import { attrs, bind, type SoundParam } from "./core/bind.js";
import { play, start } from "./core/engine.js";
import { getTheme, setTheme } from "./core/registry.js";
import type { Cue, CueName, Handle, PlayOptions, Theme } from "./core/types.js";

export { attrs, type SoundParam };

export function useSound(
	cue: CueName | Cue,
	options?: PlayOptions,
): (overrides?: PlayOptions) => Handle {
	const latest = useRef(options);
	latest.current = options;
	return useCallback(
		(overrides?: PlayOptions) => play(cue, { ...latest.current, ...overrides }),
		[cue],
	);
}

export function useHold(
	cue: CueName | Cue,
	options?: PlayOptions,
): { start: (overrides?: PlayOptions) => void; release: () => void } {
	const latest = useRef(options);
	latest.current = options;
	const handle = useRef<Handle | null>(null);

	useEffect(
		() => () => {
			handle.current?.release();
			handle.current = null;
		},
		[],
	);

	const begin = useCallback(
		(overrides?: PlayOptions) => {
			handle.current?.release();
			handle.current = start(cue, { ...latest.current, ...overrides });
		},
		[cue],
	);
	const release = useCallback(() => {
		handle.current?.release();
		handle.current = null;
	}, []);

	return { start: begin, release };
}

export function useBind(
	root?: RefObject<Element | null> | Element | null,
): void {
	const isRef = root !== null && typeof root === "object" && "current" in root;
	const target = isRef
		? (root as RefObject<Element | null>).current
		: (root as Element | null | undefined);

	useEffect(() => {
		if (root === undefined) return bind();
		if (!target) return;
		return bind(target);
	}, [root, target]);
}

export function useTheme(theme: string | Theme): void {
	useEffect(() => {
		const previous = getTheme().name;
		setTheme(theme);
		return () => {
			if (typeof theme === "string" && theme === previous) return;
			setTheme(previous);
		};
	}, [theme]);
}

export function sound(param: SoundParam): Record<string, string> {
	return attrs(param);
}
