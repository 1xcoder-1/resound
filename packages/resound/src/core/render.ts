import { arrange, EMPHASIS_GAIN } from "./cue.js";
import { type Effect, insert } from "./effect.js";
import { clamp } from "./layer.js";
import { type Bus, getNoise } from "./output.js";
import { nudge, seeded } from "./random.js";
import type {
	Cue,
	Emphasis,
	PlayOptions,
	RenderContext,
	Theme,
} from "./types.js";

export interface Rendered {
	readonly end: number;
	readonly tail: number;
	release(at: number): number;
	stop(at: number): void;
	fade(at: number, duration: number): void;
	disconnect(): void;
}

const EMPHASES: readonly Emphasis[] = ["subtle", "normal", "strong"];

export function toEmphasis(value: unknown): Emphasis {
	return EMPHASES.includes(value as Emphasis) ? (value as Emphasis) : "normal";
}

export function renderCue(
	context: BaseAudioContext,
	bus: Bus,
	cue: Cue,
	theme: Theme,
	options: PlayOptions,
	held: boolean,
	startTime: number,
): Rendered | null {
	const emphasis = toEmphasis(options.emphasis);
	const layers = arrange(cue.layers, emphasis);
	if (layers.length === 0) return null;

	const { vary } = cue;
	const random =
		options.random ??
		(options.seed !== undefined ? seeded(options.seed) : Math.random);
	const pitch =
		2 ** ((options.pitch ?? 0) / 12) *
		(vary?.pitch ? nudge(vary.pitch, random) : 1);
	const force = vary?.level ? nudge(vary.level, random) : 1;
	const stretch =
		Math.max(0.1, options.stretch ?? 1) *
		(vary?.time ? nudge(vary.time, random) : 1);

	const master = context.createGain();
	const level =
		cue.gain *
		theme.gain *
		EMPHASIS_GAIN[emphasis] *
		clamp(options.volume ?? 1, 0, 1);
	master.gain.value = level;

	const owned: AudioNode[] = [master];
	const faders: AudioParam[] = [master.gain];
	let output: AudioNode = master;
	for (const effect of cue.effects) {
		if (effect.mode !== "insert") continue;
		output = insert(context, effect, output);
		owned.push(output);
	}
	if (options.pan) {
		const panner = context.createStereoPanner();
		panner.pan.value = clamp(options.pan, -1, 1);
		output.connect(panner);
		output = panner;
		owned.push(panner);
	}
	output.connect(bus.input);

	let tail = 0;
	const send = (effect: Effect, amount: number) => {
		if (amount <= 0) return;
		const gain = context.createGain();
		gain.gain.value = amount;
		const nodes = effect.build(context);
		const kill = context.createGain();
		output.connect(gain).connect(nodes.input);
		nodes.output.connect(kill).connect(bus.input);
		owned.push(gain, nodes.input, nodes.output, kill);
		faders.push(gain.gain, kill.gain);
		tail = Math.max(tail, effect.tail);
	};
	for (const effect of cue.effects)
		if (effect.mode === "send") send(effect, effect.mix);
	if (theme.space) send(theme.space, theme.space.mix * cue.room * theme.room);

	const base: Omit<RenderContext, "time"> = {
		context,
		destination: master,
		pitch,
		force,
		stretch,
		held,
		random,
		noise: (color) => getNoise(context, color),
	};
	const voices = layers.map((layer) =>
		layer.render({ ...base, time: startTime + layer.offset * stretch }),
	);

	return {
		get end() {
			return Math.max(...voices.map((voice) => voice.end));
		},
		tail,
		release(at) {
			return Math.max(...voices.map((voice) => voice.release(at)));
		},
		stop(at) {
			for (const voice of voices) voice.stop(at);
		},
		fade(at, duration) {
			for (const param of faders) {
				param.cancelScheduledValues(at);
				param.setValueAtTime(param.value, at);
				param.setTargetAtTime(0, at, duration / 4);
			}
			for (const voice of voices) voice.stop(at + duration);
		},
		disconnect() {
			for (const node of owned) node.disconnect();
		},
	};
}
