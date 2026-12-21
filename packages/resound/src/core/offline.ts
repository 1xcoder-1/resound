import { cueLength } from "./cue.js";
import { createBus } from "./output.js";
import { resolveCue } from "./registry.js";
import { renderCue, toEmphasis } from "./render.js";
import type { Cue, CueName, PlayOptions } from "./types.js";

export interface RenderOptions extends PlayOptions {
	sampleRate?: number;
	tail?: boolean;
	held?: boolean;
	hold?: number;
}

type OfflineConstructor = new (
	channels: number,
	length: number,
	sampleRate: number,
) => OfflineAudioContext;

export async function renderToBuffer(
	cue: CueName | Cue,
	options: RenderOptions = {},
): Promise<AudioBuffer> {
	const resolved = resolveCue(cue, options.theme);
	if (!resolved) throw new Error(`resound: unknown cue "${String(cue)}"`);
	const Offline = (
		globalThis as unknown as { OfflineAudioContext?: OfflineConstructor }
	).OfflineAudioContext;
	if (!Offline)
		throw new Error("resound: OfflineAudioContext is not available here");

	const sampleRate = options.sampleRate ?? 48000;
	const stretch =
		Math.max(0.1, options.stretch ?? 1) * (1 + (resolved.cue.vary?.time ?? 0));
	const effects = [
		...resolved.cue.effects,
		...(resolved.theme.space ? [resolved.theme.space] : []),
	];
	const tail =
		options.tail === false
			? 0
			: Math.max(0, ...effects.map((effect) => effect.tail));
	const delay = Math.max(0, options.delay ?? 0);
	const hold = options.held ? Math.max(0, options.hold ?? 1) : 0;
	const seconds =
		delay +
		cueLength(resolved.cue, toEmphasis(options.emphasis), stretch) +
		hold +
		tail +
		0.05;

	const context = new Offline(
		2,
		Math.max(1, Math.ceil(seconds * sampleRate)),
		sampleRate,
	);
	const bus = createBus(context);
	const rendered = renderCue(
		context,
		bus,
		resolved.cue,
		resolved.theme,
		options,
		options.held === true,
		delay,
	);
	if (rendered && options.held) rendered.release(delay + hold);
	return context.startRendering();
}

export function encodeWav(
	buffer: AudioBuffer,
	bitDepth: 16 | 24 | 32 = 16,
): Blob {
	const channels = buffer.numberOfChannels;
	const sampleRate = buffer.sampleRate;
	const length = buffer.length;
	const bytesPerSample = bitDepth / 8;
	const blockAlign = channels * bytesPerSample;
	const dataSize = length * blockAlign;
	const out = new ArrayBuffer(44 + dataSize);
	const view = new DataView(out);
	const writeString = (offset: number, value: string) => {
		for (let i = 0; i < value.length; i++)
			view.setUint8(offset + i, value.charCodeAt(i));
	};
	writeString(0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeString(8, "WAVE");
	writeString(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, channels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * blockAlign, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, bitDepth, true);
	writeString(36, "data");
	view.setUint32(40, dataSize, true);

	const channelData = Array.from({ length: channels }, (_, channel) =>
		buffer.getChannelData(channel),
	);
	let offset = 44;
	for (let i = 0; i < length; i++) {
		for (let channel = 0; channel < channels; channel++) {
			const data = channelData[channel]!;
			const sample = Math.max(-1, Math.min(1, data[i] ?? 0));
			if (bitDepth === 16) {
				view.setInt16(
					offset,
					sample < 0 ? sample * 0x8000 : sample * 0x7fff,
					true,
				);
			} else if (bitDepth === 24) {
				const value = sample < 0 ? sample * 0x800000 : sample * 0x7fffff;
				const integer = Math.round(value);
				view.setUint8(offset, integer & 0xff);
				view.setUint8(offset + 1, (integer >> 8) & 0xff);
				view.setUint8(offset + 2, (integer >> 16) & 0xff);
			} else {
				view.setFloat32(offset, sample, true);
			}
			offset += bytesPerSample;
		}
	}
	return new Blob([out], { type: "audio/wav" });
}
