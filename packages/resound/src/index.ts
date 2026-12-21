export {
	attach,
	attrs,
	bind,
	type SoundParam,
	type Trigger,
} from "./core/bind.js";
export {
	cueLength,
	defineCue,
	defineTheme,
	isCue,
	isTheme,
	type ThemeDefinition,
} from "./core/cue.js";
export {
	defineEffect,
	type Effect,
	type EffectDefinition,
	type EffectNodes,
} from "./core/effect.js";
export {
	getVolume,
	isEnabled,
	play,
	setEnabled,
	setVolume,
	start,
	stopAll,
	unlock,
} from "./core/engine.js";
export {
	buildChain,
	type Chain,
	type ChainOptions,
	defineLayer,
} from "./core/layer.js";
export {
	encodeWav,
	type RenderOptions,
	renderToBuffer,
} from "./core/offline.js";
export {
	getTheme,
	listThemes,
	registerTheme,
	setTheme,
} from "./core/registry.js";
export type {
	BuiltinCue,
	Cue,
	CueDefinition,
	CueName,
	Emphasis,
	EnvelopeOptions,
	FilterOptions,
	Handle,
	Layer,
	LayerBase,
	LayerInput,
	LayerVoice,
	Modulation,
	NoiseColor,
	PlayOptions,
	RenderContext,
	Theme,
	Variation,
} from "./core/types.js";
export { glass } from "./themes/glass.js";
export {
	soundCategories,
	soundNames,
	sounds,
	type SoundCategory,
	type SoundName,
} from "./library.js";

export const cues = [
	"tap",
	"type",
	"select",
	"toggle",
	"open",
	"close",
	"success",
	"warning",
	"error",
	"notify",
	"loading",
] as const;
