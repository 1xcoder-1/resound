import { describe, expect, it } from "vitest";
import { defineCue } from "../src/core/cue";
import { encodeWav, renderToBuffer } from "../src/core/offline";
import { tone } from "../src/layers/tone";

class FakeOfflineAudioContext {
	sampleRate: number;
	length: number;
	numberOfChannels: number;
	currentTime = 0;
	destination = { connect() {}, disconnect() {} };
	constructor(channels: number, length: number, sampleRate: number) {
		this.numberOfChannels = channels;
		this.length = length;
		this.sampleRate = sampleRate;
	}
	createGain() {
		return {
			gain: {
				value: 1,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
				cancelAndHoldAtTime() {},
			},
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createOscillator() {
		return {
			frequency: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
			},
			detune: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
			},
			type: "sine",
			connect() {
				return this;
			},
			disconnect() {},
			start() {},
			stop() {},
		};
	}
	createBuffer(channels: number, length: number) {
		return {
			numberOfChannels: channels,
			length,
			sampleRate: this.sampleRate,
			getChannelData: () => new Float32Array(length),
		};
	}
	createBufferSource() {
		return {
			buffer: null,
			loop: false,
			connect() {
				return this;
			},
			disconnect() {},
			start() {},
			stop() {},
		};
	}
	createBiquadFilter() {
		return {
			frequency: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
			},
			Q: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
			},
			gain: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
				exponentialRampToValueAtTime() {},
				setTargetAtTime() {},
				cancelScheduledValues() {},
			},
			type: "lowpass",
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createStereoPanner() {
		return {
			pan: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {} },
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createDynamicsCompressor() {
		return {
			threshold: { value: 0 },
			knee: { value: 0 },
			ratio: { value: 0 },
			attack: { value: 0 },
			release: { value: 0 },
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createWaveShaper() {
		return {
			curve: null,
			oversample: "none",
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createConvolver() {
		return {
			buffer: null,
			normalize: true,
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	createDelay() {
		return {
			delayTime: {
				value: 0,
				setValueAtTime() {},
				linearRampToValueAtTime() {},
			},
			connect() {
				return this;
			},
			disconnect() {},
		};
	}
	async startRendering() {
		return {
			numberOfChannels: this.numberOfChannels,
			sampleRate: this.sampleRate,
			length: this.length,
			duration: this.length / this.sampleRate,
			getChannelData: () => new Float32Array(this.length),
		} as unknown as AudioBuffer;
	}
}

describe("offline rendering", () => {
	it("encodes a 16-bit WAV blob", () => {
		const buffer = {
			numberOfChannels: 1,
			sampleRate: 8000,
			length: 2,
			getChannelData: () => new Float32Array([0, 1]),
		} as unknown as AudioBuffer;
		const blob = encodeWav(buffer);
		expect(blob.type).toBe("audio/wav");
		expect(blob.size).toBe(44 + 2 * 2);
	});

	it("renders a cue into an AudioBuffer", async () => {
		const previous = (
			globalThis as unknown as { OfflineAudioContext?: unknown }
		).OfflineAudioContext;
		(
			globalThis as unknown as { OfflineAudioContext?: unknown }
		).OfflineAudioContext = FakeOfflineAudioContext as unknown;
		try {
			const cue = defineCue({ layers: [tone({ frequency: 440, decay: 0.1 })] });
			const buffer = await renderToBuffer(cue, { sampleRate: 22050, seed: 1 });
			expect(buffer.sampleRate).toBe(22050);
			expect(buffer.length).toBeGreaterThan(0);
		} finally {
			(
				globalThis as unknown as { OfflineAudioContext?: unknown }
			).OfflineAudioContext = previous;
		}
	});

	it("supports held rendering with a hold duration", async () => {
		const previous = (
			globalThis as unknown as { OfflineAudioContext?: unknown }
		).OfflineAudioContext;
		(
			globalThis as unknown as { OfflineAudioContext?: unknown }
		).OfflineAudioContext = FakeOfflineAudioContext as unknown;
		try {
			const cue = defineCue({ layers: [tone({ frequency: 440, decay: 0.1 })] });
			const buffer = await renderToBuffer(cue, {
				sampleRate: 22050,
				held: true,
				hold: 0.5,
				seed: 1,
			});
			expect(buffer.duration).toBeGreaterThan(0.5);
		} finally {
			(
				globalThis as unknown as { OfflineAudioContext?: unknown }
			).OfflineAudioContext = previous;
		}
	});
});
