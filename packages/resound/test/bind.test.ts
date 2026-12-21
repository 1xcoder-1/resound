import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const played = vi.hoisted(() => [] as [unknown, Record<string, unknown>][]);

vi.mock("../src/core/engine", () => ({
	play: (cue: unknown, options: Record<string, unknown>) => {
		played.push([cue, options]);
	},
}));

const { attach, attrs, bind, keyKind, triggerOf } = await import(
	"../src/core/bind"
);

let unbind: () => void;

beforeEach(() => {
	played.length = 0;
	document.body.innerHTML = "";
	unbind = bind();
});

afterEach(() => unbind());

const html = (markup: string) => {
	document.body.innerHTML = markup;
};

const key = (element: Element, init: KeyboardEventInit) =>
	element.dispatchEvent(
		new KeyboardEvent("keydown", { bubbles: true, ...init }),
	);

describe("bind", () => {
	it("infers the trigger from the element", () => {
		html(
			`<button data-resound></button><input data-resound><select data-resound></select><div data-resound data-resound-on="hover"></div>`,
		);
		const [button, input, select, div] = [
			...document.querySelectorAll("[data-resound]"),
		];
		expect(triggerOf(button!)).toBe("click");
		expect(triggerOf(input!)).toBe("key");
		expect(triggerOf(select!)).toBe("change");
		expect(triggerOf(div!)).toBe("hover");
	});

	it("plays the named cue on click with inherited options", () => {
		html(
			`<div data-resound-emphasis="subtle" data-resound-theme="wood"><button data-resound="open" data-resound-volume="0.5">x</button></div>`,
		);
		document.querySelector("button")!.click();
		expect(played).toEqual([
			["open", { emphasis: "subtle", theme: "wood", volume: 0.5 }],
		]);
	});

	it("defaults an empty attribute to the trigger's cue", () => {
		html(`<button data-resound>x</button>`);
		document.querySelector("button")!.click();
		expect(played[0]![0]).toBe("tap");
	});

	it("treats React's boolean attribute as the default cue", () => {
		html(`<input data-resound="true"><button data-resound="true">x</button>`);
		key(document.querySelector("input")!, { key: "a" });
		document.querySelector("button")!.click();
		expect(played.map(([cue]) => cue)).toEqual(["type", "tap"]);
	});

	it("skips an unknown cue name instead of playing the wrong sound", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		html(`<button data-resound="nope">x</button>`);
		document.querySelector("button")!.click();
		expect(played).toHaveLength(0);
		expect(warn).toHaveBeenCalledOnce();
		warn.mockRestore();
	});

	it("lets the innermost marked element decide, once per event", () => {
		html(`<div data-resound="close"><button data-resound="open">x</button></div>`);
		document.querySelector("button")!.click();
		expect(played.map(([cue]) => cue)).toEqual(["open"]);
	});

	it("plays only once with two bound roots", () => {
		const second = bind(document.body);
		html(`<button data-resound>x</button>`);
		document.querySelector("button")!.click();
		second();
		expect(played).toHaveLength(1);
	});

	it("stays quiet for disabled controls and password fields", () => {
		html(
			`<button data-resound aria-disabled="true">x</button><input type="password" data-resound>`,
		);
		document.querySelector("button")!.click();
		key(document.querySelector("input")!, { key: "a" });
		expect(played).toHaveLength(0);
	});

	it("does not play for a password field inside a sound-marked ancestor", () => {
		html(`<div data-resound-on="key"><input type="password"></div>`);
		key(document.querySelector("input")!, { key: "a" });
		expect(played).toHaveLength(0);
	});

	it("lets a child opt out of an ancestor sound", () => {
		html(
			`<div data-resound="tap"><button data-resound="off">skip</button><button id="play">go</button></div>`,
		);
		document.querySelector("button")!.click();
		(document.querySelector("#play") as HTMLButtonElement).click();
		expect(played.map(([cue]) => cue)).toEqual(["tap"]);
	});

	it("shapes typing by key and skips shortcuts", () => {
		html(`<textarea data-resound></textarea>`);
		const field = document.querySelector("textarea")!;
		key(field, { key: "a" });
		key(field, { key: " " });
		key(field, { key: "Enter" });
		key(field, { key: "c", metaKey: true });
		key(field, { key: "ArrowLeft" });
		expect(played.map(([cue]) => cue)).toEqual(["type", "type", "type"]);
		expect(played[1]![1].pitch).toBeLessThan(0);
		expect(played[2]![1].emphasis).toBe("strong");
	});

	it("plays Enter as a heavier key in a single-line input", () => {
		html(`<input data-resound>`);
		expect(
			keyKind(
				new KeyboardEvent("keydown", { key: "Enter" }),
				document.querySelector("input")!,
			),
		).toBe("enter");
	});

	it("plays select on change", () => {
		html(`<select data-resound><option>a</option><option>b</option></select>`);
		document
			.querySelector("select")!
			.dispatchEvent(new Event("change", { bubbles: true }));
		expect(played[0]![0]).toBe("select");
	});

	it("stops listening once every caller has unbound", () => {
		unbind();
		html(`<button data-resound>x</button>`);
		document.querySelector("button")!.click();
		expect(played).toHaveLength(0);
		unbind = bind();
	});
});

describe("attrs and attach", () => {
	it("spells options as data attributes", () => {
		expect(attrs({ cue: "success", emphasis: "strong", on: "press" })).toEqual({
			"data-resound": "success",
			"data-resound-on": "press",
			"data-resound-emphasis": "strong",
		});
	});

	it("attaches, updates and cleans up an element", () => {
		html(`<button>x</button>`);
		const button = document.querySelector("button")!;
		const handle = attach(button, "toggle");
		button.click();
		handle.update({ cue: "close", emphasis: "subtle" });
		button.click();
		handle.destroy();
		expect(button.hasAttribute("data-resound")).toBe(false);
		expect(played).toEqual([
			["toggle", {}],
			["close", { emphasis: "subtle" }],
		]);
	});
});
