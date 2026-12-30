import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Download, i as LockOpen, o as Dices, r as Lock, s as Copy, t as Undo2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DIQVjvjE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Panel({ title, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "min-w-0 border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2 sm:px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-sm font-bold tracking-wide text-bright",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-accent",
					children: "> "
				}), title]
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-dim",
				children: hint
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 p-3 sm:p-4",
			children
		})]
	});
}
function Btn({ children, onClick, pressed, flash, disabled, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title,
		disabled,
		"aria-pressed": pressed,
		onClick,
		className: "inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-xs font-bold tracking-wide transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 " + (pressed ? "border-border-active bg-card-hover text-accent " : "border-border bg-bg text-bright hover:border-border-active hover:bg-card-hover ") + (flash ? "meow-flash" : ""),
		children
	});
}
function Kbd({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
		className: "border border-border bg-status px-1.5 py-0.5 text-xs font-bold text-bright",
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block min-w-0 space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold tracking-wide text-dim",
			children: label
		}), children]
	});
}
var fieldClass = "w-full min-w-0 border border-border bg-bg px-3 py-2 text-sm text-bright outline-none focus:border-border-active";
var HARMONIES = [
	{
		id: "aleatoria",
		label: "ALEATORIA"
	},
	{
		id: "analoga",
		label: "ANÁLOGA"
	},
	{
		id: "complementaria",
		label: "COMPLEMENTO"
	},
	{
		id: "triadica",
		label: "TRÍADA"
	},
	{
		id: "monocroma",
		label: "MONO"
	},
	{
		id: "dividida",
		label: "DIVIDIDA"
	},
	{
		id: "degradado",
		label: "DEGRADADO"
	},
	{
		id: "neon",
		label: "NEÓN"
	},
	{
		id: "mosaico",
		label: "MOSAICO"
	},
	{
		id: "pastel",
		label: "PASTEL"
	},
	{
		id: "tierra",
		label: "TIERRA"
	}
];
var INITIAL_SWATCHES = [
	{
		hex: "#14110E",
		locked: false
	},
	{
		hex: "#E8873A",
		locked: false
	},
	{
		hex: "#F4E7C8",
		locked: false
	},
	{
		hex: "#3DFF8A",
		locked: false
	},
	{
		hex: "#147A62",
		locked: false
	}
];
var BLACK = "#000000";
var WHITE = "#FFFFFF";
function parseHex(input) {
	let s = input.trim().replace(/^#/, "");
	if (/^[0-9a-fA-F]{3}$/.test(s)) s = s.split("").map((c) => c + c).join("");
	if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
	return `#${s.toUpperCase()}`;
}
function hexToRgb(hex) {
	const safe = parseHex(hex) ?? BLACK;
	const v = Number.parseInt(safe.slice(1), 16);
	return {
		r: v >> 16 & 255,
		g: v >> 8 & 255,
		b: v & 255
	};
}
function rgbToHex(r, g, b) {
	const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
	return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}
function hexToHsl(hex) {
	const { r, g, b } = hexToRgb(hex);
	const R = r / 255;
	const G = g / 255;
	const B = b / 255;
	const max = Math.max(R, G, B);
	const min = Math.min(R, G, B);
	const l = (max + min) / 2;
	if (max === min) return {
		h: 0,
		s: 0,
		l: l * 100
	};
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	let h = 0;
	if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
	else if (max === G) h = (B - R) / d + 2;
	else h = (R - G) / d + 4;
	return {
		h: h * 60,
		s: s * 100,
		l: l * 100
	};
}
function hslToHex(h, s, l) {
	const S = Math.max(0, Math.min(100, s)) / 100;
	const L = Math.max(0, Math.min(100, l)) / 100;
	const hue = (h % 360 + 360) % 360;
	const c = (1 - Math.abs(2 * L - 1)) * S;
	const hp = hue / 60;
	const x = c * (1 - Math.abs(hp % 2 - 1));
	let r = 0;
	let g = 0;
	let b = 0;
	if (hp < 1) [r, g, b] = [
		c,
		x,
		0
	];
	else if (hp < 2) [r, g, b] = [
		x,
		c,
		0
	];
	else if (hp < 3) [r, g, b] = [
		0,
		c,
		x
	];
	else if (hp < 4) [r, g, b] = [
		0,
		x,
		c
	];
	else if (hp < 5) [r, g, b] = [
		x,
		0,
		c
	];
	else [r, g, b] = [
		c,
		0,
		x
	];
	const m = L - c / 2;
	const ch = (n) => Math.round((n + m) * 255);
	return rgbToHex(ch(r), ch(g), ch(b));
}
function formatRgb(hex) {
	const { r, g, b } = hexToRgb(hex);
	return `rgb(${r}, ${g}, ${b})`;
}
function formatHsl(hex) {
	const { h, s, l } = hexToHsl(hex);
	return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}
function channel$1(c) {
	const s = c / 255;
	return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
}
function contrastRatio(a, b) {
	const A = hexToRgb(a);
	const B = hexToRgb(b);
	const L1 = .2126 * channel$1(A.r) + .7152 * channel$1(A.g) + .0722 * channel$1(A.b);
	const L2 = .2126 * channel$1(B.r) + .7152 * channel$1(B.g) + .0722 * channel$1(B.b);
	const hi = Math.max(L1, L2);
	const lo = Math.min(L1, L2);
	return (hi + .05) / (lo + .05);
}
function grade(ratio) {
	if (ratio >= 7) return "AAA";
	if (ratio >= 4.5) return "AA";
	if (ratio >= 3) return "AA G";
	return "NO";
}
function bestText(bg) {
	return contrastRatio(bg, BLACK) >= contrastRatio(bg, WHITE) ? BLACK : WHITE;
}
function paletteCss(hexes, prefix) {
	const name = prefix.replace(/[^a-zA-Z0-9-_]/g, "").replace(/^-+/, "") || "meow";
	const safe = hexes.map((hex) => parseHex(hex) ?? BLACK);
	const lines = safe.map((hex, i) => `  --${name}-${i + 1}: ${hex}; /* ${formatRgb(hex)} · ${formatHsl(hex)} */`);
	lines.push(`  --${name}-degradado: linear-gradient(90deg, ${safe.join(", ")});`);
	return `:root {\n${lines.join("\n")}\n}\n`;
}
function designCss(hexes, prefix) {
	const name = prefix.replace(/[^a-zA-Z0-9-_]/g, "").replace(/^-+/, "") || "meow";
	const safe = hexes.map((hex) => parseHex(hex) ?? BLACK);
	return {
		gradient: `.${name}-degradado {\n  background: linear-gradient(90deg, ${safe.join(", ")});\n}\n`,
		mosaic: `.${name}-mosaico {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n}\n${safe.map((hex, i) => `.${name}-mosaico > :nth-child(${i + 1}) {\n  background: ${hex};\n}\n`).join("")}`,
		neon: safe.map((hex, i) => `.${name}-neon-${i + 1} {\n  background: #050505;\n  color: ${hex};\n  box-shadow: 0 0 18px ${hex};\n}\n`).join("")
	};
}
function clamp$1(n, a, b) {
	return Math.min(b, Math.max(a, n));
}
function tone(h, s, l) {
	return {
		h: (h % 360 + 360) % 360,
		s: clamp$1(s, 8, 92),
		l: clamp$1(l, 18, 86)
	};
}
function targetsFor(mode, base) {
	const s = 58 + Math.random() * 24;
	const l = 46 + Math.random() * 12;
	const map = (offsets, sat, light) => offsets.map((d, i) => tone(base + d, sat - i * 2, light(i)));
	switch (mode) {
		case "analoga": return map([
			0,
			16,
			-18,
			34,
			-34
		], s, (i) => l + (i - 2) * 7);
		case "complementaria": return map([
			0,
			180,
			14,
			194,
			-16
		], s, (i) => l + (i % 2 === 0 ? -8 : 10));
		case "triadica": return map([
			0,
			120,
			240,
			16,
			136
		], s, (i) => 36 + i * 9);
		case "monocroma": return [
			22,
			36,
			50,
			66,
			80
		].map((L, i) => tone(base, 28 + i * 10, L));
		case "dividida": return map([
			0,
			150,
			210,
			18,
			-20
		], s, (i) => l + (i - 2) * 6);
		case "degradado": return [
			22,
			34,
			48,
			62,
			78
		].map((L, i) => tone(base, 78 - i * 6, L));
		case "neon": return [
			0,
			42,
			168,
			198,
			312
		].map((d, i) => ({
			h: (base + d) % 360,
			s: 92,
			l: i % 2 === 0 ? 58 : 66
		}));
		case "mosaico": return [
			0,
			36,
			78,
			150,
			210
		].map((d, i) => ({
			h: (base + d) % 360,
			s: 64 + i % 3 * 8,
			l: i % 2 === 0 ? 32 : 62
		}));
		case "pastel": return [
			0,
			24,
			-22,
			48,
			-46
		].map((d, i) => tone(base + d, 36, 74 + i % 2 * 4));
		case "tierra": return [
			22,
			34,
			48,
			78,
			16
		].map((h, i) => tone(h, 38 + i * 6, 26 + i * 11));
		default: return Array.from({ length: 5 }, () => tone(Math.random() * 360, 48 + Math.random() * 40, 32 + Math.random() * 40));
	}
}
function remix(swatches, harmony) {
	const anchor = swatches.find((s) => s.locked);
	const targets = targetsFor(harmony, anchor ? hexToHsl(anchor.hex).h : Math.random() * 360);
	return swatches.map((s, i) => s.locked ? s : {
		...s,
		hex: hslToHex(targets[i].h, targets[i].s, targets[i].l)
	});
}
var TEXT_SAMPLES = [{
	id: "negro",
	label: "NEGRO",
	hex: BLACK
}, {
	id: "blanco",
	label: "BLANCO",
	hex: WHITE
}];
var ASCII_LAYOUTS = [
	{
		id: "bloques",
		label: "BLOQUES"
	},
	{
		id: "hash",
		label: "HASH"
	},
	{
		id: "puntos",
		label: "PUNTOS"
	},
	{
		id: "sombra",
		label: "SOMBRA"
	},
	{
		id: "caja",
		label: "CAJA"
	},
	{
		id: "doble",
		label: "DOBLE"
	},
	{
		id: "gato",
		label: "GATO"
	},
	{
		id: "comentario",
		label: "COMENTARIO"
	},
	{
		id: "apilado",
		label: "APILADO"
	},
	{
		id: "onda",
		label: "ONDA"
	}
];
var FONT = {
	A: "0111010001111111000110001",
	B: "1111010001111101000111110",
	C: "0111110000100001000001111",
	D: "1111010001100011000111110",
	E: "1111110000111101000011111",
	F: "1111110000111101000010000",
	G: "0111110000101111000101111",
	H: "1000110001111111000110001",
	I: "1111100100001000010011111",
	J: "0011100001000011000101110",
	K: "1000110010111001001010001",
	L: "1000010000100001000011111",
	M: "1000111011101011000110001",
	N: "1000111001101011001110001",
	O: "0111010001100011000101110",
	P: "1111010001111101000010000",
	Q: "0111010001100011001101111",
	R: "1111010001111101001010001",
	S: "0111110000011100000111110",
	T: "1111100100001000010000100",
	U: "1000110001100011000101110",
	V: "1000110001100010101000100",
	W: "1000110001101011101110001",
	X: "1000101010001000101010001",
	Y: "1000101010001000010000100",
	Z: "1111100010001000100011111",
	"0": "0111010011101011100101110",
	"1": "0010001100001000010001110",
	"2": "0111010001001100100011111",
	"3": "1111000001011100000111110",
	"4": "1001010010111110001000010",
	"5": "1111110000111100000111110",
	"6": "0111010000111101000101110",
	"7": "1111100010001000100001000",
	"8": "0111010001011101000101110",
	"9": "0111010001011110000101110",
	" ": "0000000000000000000000000",
	"!": "0010000100001000000000100",
	"?": "0111010001001100000000100",
	".": "0000000000000000000000100",
	"-": "0000000000111110000000000",
	_: "0000000000000000000011111",
	":": "0010000000001000000000100",
	"/": "0000100010001000100010000",
	"#": "0101011111010101111101010",
	"@": "0111010001101111000001110",
	"+": "0010000100111110010000100",
	"*": "1010101110111110111001010",
	"'": "0010000100000000000000000",
	",": "0000000000001000010001000"
};
function fold(text) {
	return text.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}
function glyphRows(ch) {
	const bits = FONT[ch] ?? FONT["?"];
	return [
		0,
		1,
		2,
		3,
		4
	].map((i) => bits.slice(i * 5, i * 5 + 5));
}
function inkFor(layout) {
	if (layout === "hash" || layout === "comentario") return "#";
	if (layout === "puntos") return "*";
	return "#";
}
function blockInk(layout) {
	if (layout === "hash" || layout === "comentario") return "#";
	if (layout === "puntos") return "*";
	return "█";
}
function banner(text, ink) {
	const rows = [
		"",
		"",
		"",
		"",
		""
	];
	for (const ch of text) {
		const g = glyphRows(ch);
		for (let r = 0; r < 5; r++) rows[r] += g[r].replace(/1/g, ink).replace(/0/g, " ") + " ";
	}
	return rows.map((line) => line.replace(/\s+$/, ""));
}
function wrapWords(text, max = 14) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	const lines = [];
	let cur = "";
	for (const word of words) {
		if (word.length > max) {
			if (cur) lines.push(cur);
			for (let i = 0; i < word.length; i += max) lines.push(word.slice(i, i + max));
			cur = "";
			continue;
		}
		const next = cur ? `${cur} ${word}` : word;
		if (next.length > max && cur) {
			lines.push(cur);
			cur = word;
		} else cur = next;
	}
	if (cur) lines.push(cur);
	return lines.length ? lines : [""];
}
function stackBanners(text, ink, gap) {
	const parts = wrapWords(text);
	const out = [];
	parts.forEach((part, i) => {
		if (i > 0 && gap) out.push("");
		out.push(...banner(part, ink));
	});
	return out;
}
function visualWidth(line) {
	return [...line].length;
}
function padLine(line, width) {
	const gap = width - visualWidth(line);
	return gap > 0 ? line + " ".repeat(gap) : line;
}
function frame(lines, double) {
	const w = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0);
	const h = double ? "═" : "─";
	const v = double ? "║" : "│";
	const tl = double ? "╔" : "┌";
	const tr = double ? "╗" : "┐";
	const bl = double ? "╚" : "└";
	const br = double ? "╝" : "┘";
	const bar = h.repeat(w + 2);
	return [
		tl + bar + tr,
		...lines.map((line) => `${v} ${padLine(line, w)} ${v}`),
		bl + bar + br
	];
}
function addShadow(lines, ink) {
	const width = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0) + 1;
	const src = lines.map((line) => [...padLine(line, width)]);
	const out = src.map((row) => [...row]);
	out.push(Array.from({ length: width }, () => " "));
	for (let y = 0; y < src.length; y++) for (let x = 0; x < src[y].length; x++) if (src[y][x] === ink && out[y + 1][x + 1] === " ") out[y + 1][x + 1] = "░";
	return out.map((row) => row.join("").replace(/\s+$/, ""));
}
function commentWrap(lines) {
	return [
		"/**",
		...lines.map((line) => ` * ${line}`),
		" */"
	];
}
function cat() {
	return [
		"  /\\_/\\",
		" ( o.o )  meow",
		"  > ^ <"
	];
}
function renderAscii(raw, layout) {
	const text = fold(raw);
	if (!text.trim()) return [];
	const ink = blockInk(layout);
	let lines;
	if (layout === "apilado") lines = stackBanners(text, "█", true);
	else if (layout === "onda") lines = stackBanners(text, "█", false).map((line, i) => line.trim() === "" ? "" : `${" ".repeat((Math.sin(i * .85) + 1) * 2)}` + line);
	else if (layout === "hash" || layout === "puntos" || layout === "comentario") lines = stackBanners(text, inkFor(layout) === "*" ? "*" : "#", false);
	else lines = stackBanners(text, ink, false);
	if (layout === "sombra") lines = addShadow(lines, "█");
	if (layout === "caja" || layout === "gato") lines = frame(lines, false);
	if (layout === "doble") lines = frame(lines, true);
	if (layout === "gato") lines = [...cat(), ...lines];
	if (layout === "comentario") lines = commentWrap(lines);
	return lines;
}
function paintLine(line, colorAt) {
	const runs = [];
	for (let i = 0; i < line.length; i++) {
		const ch = line[i];
		const color = ch === " " ? null : colorAt(i, ch);
		const last = runs[runs.length - 1];
		if (last && last.color === color) last.text += ch;
		else runs.push({
			text: ch,
			color
		});
	}
	return runs;
}
function colorAtFactory(mode, colors, solid, lineIndex) {
	const safe = colors.length ? colors : ["#00FF66"];
	if (mode === "solido") {
		const hex = safe[Math.min(solid, safe.length - 1)];
		return () => hex;
	}
	if (mode === "linea") return () => safe[lineIndex % safe.length];
	let n = 0;
	return () => {
		const hex = safe[n % safe.length];
		n += 1;
		return hex;
	};
}
function ansi(hex, text) {
	const { r, g, b } = hexToRgb(hex);
	return `\u001b[38;2;${r};${g};${b}m${text}\u001b[0m`;
}
function toAnsi(lines, mode, colors, solid) {
	return lines.map((line, lineIndex) => {
		const colorAt = colorAtFactory(mode, colors, solid, lineIndex);
		return paintLine(line, (i) => colorAt(i)).map((run) => run.color ? ansi(run.color, run.text) : run.text).join("");
	}).join("\n");
}
var CSS_KINDS = [
	{
		id: "boton",
		label: "BOTÓN"
	},
	{
		id: "tarjeta",
		label: "TARJETA"
	},
	{
		id: "alerta",
		label: "ALERTA"
	},
	{
		id: "insignia",
		label: "INSIGNIA"
	},
	{
		id: "campo",
		label: "CAMPO"
	},
	{
		id: "atajo",
		label: "ATAJO"
	},
	{
		id: "hero",
		label: "HERO"
	},
	{
		id: "precio",
		label: "PRECIO"
	},
	{
		id: "cita",
		label: "CITA"
	},
	{
		id: "barra",
		label: "BARRA"
	},
	{
		id: "enlace",
		label: "ENLACE"
	},
	{
		id: "pie",
		label: "PIE"
	}
];
var DEFAULT_CSS = {
	kind: "tarjeta",
	bg: 2,
	border: 0,
	accent: 1,
	fg: "auto",
	pad: 20,
	radius: 0,
	borderW: 2,
	shadow: "dura",
	uppercase: false,
	weight: 700,
	size: 14,
	tracking: 0,
	label: "EJECUTAR",
	kicker: "LAB/01",
	title: "Meow Generador",
	body: "Diseña la pieza. El HTML y el CSS salen solos."
};
var KIND_PRESET = {
	boton: {
		pad: 14,
		radius: 0,
		borderW: 2,
		uppercase: true,
		size: 13,
		tracking: 14,
		shadow: "glow"
	},
	tarjeta: {
		pad: 20,
		radius: 0,
		borderW: 2,
		uppercase: false,
		size: 14,
		tracking: 0,
		shadow: "dura"
	},
	alerta: {
		pad: 14,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 13,
		tracking: 0,
		shadow: "none"
	},
	insignia: {
		pad: 6,
		radius: 999,
		borderW: 1,
		uppercase: true,
		size: 11,
		tracking: 12,
		shadow: "none"
	},
	campo: {
		pad: 12,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 13,
		tracking: 0,
		shadow: "none"
	},
	atajo: {
		pad: 8,
		radius: 2,
		borderW: 1,
		uppercase: true,
		size: 12,
		tracking: 8,
		shadow: "dura"
	},
	hero: {
		pad: 28,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 16,
		tracking: 0,
		shadow: "none"
	},
	precio: {
		pad: 22,
		radius: 0,
		borderW: 2,
		uppercase: false,
		size: 14,
		tracking: 0,
		shadow: "dura"
	},
	cita: {
		pad: 18,
		radius: 0,
		borderW: 0,
		uppercase: false,
		size: 15,
		tracking: 0,
		shadow: "none"
	},
	barra: {
		pad: 12,
		radius: 0,
		borderW: 1,
		uppercase: true,
		size: 13,
		tracking: 6,
		shadow: "none"
	},
	enlace: {
		pad: 2,
		radius: 0,
		borderW: 2,
		uppercase: false,
		size: 15,
		tracking: 0,
		shadow: "none"
	},
	pie: {
		pad: 14,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 12,
		tracking: 0,
		shadow: "none"
	}
};
function slot$1(hexes, index) {
	return parseHex(hexes[index] ?? "") ?? parseHex(hexes[0] ?? "") ?? "#000000";
}
function resolveColors(design, hexes) {
	const bg = slot$1(hexes, design.bg);
	const border = slot$1(hexes, design.border);
	const accent = slot$1(hexes, design.accent);
	const fg = design.fg === "negro" ? "#000000" : design.fg === "blanco" ? "#FFFFFF" : bestText(bg);
	const accentFg = bestText(accent);
	const ratio = contrastRatio(bg, fg);
	return {
		bg,
		fg,
		border,
		accent,
		accentFg,
		ratio,
		grade: grade(ratio)
	};
}
function esc(value) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
function shadowCss(kind, accent) {
	if (kind === "dura") return `4px 4px 0 ${accent}`;
	if (kind === "glow") return `0 0 18px ${accent}`;
	return "none";
}
function buildPiece(design, hexes) {
	const c = resolveColors(design, hexes);
	const track = (design.tracking / 100).toFixed(2);
	const transform = design.uppercase ? "uppercase" : "none";
	const shadow = shadowCss(design.shadow, c.accent);
	const radius = `${design.radius}px`;
	const left = design.kind === "alerta" || design.kind === "cita" ? Math.max(design.borderW, 4) : design.borderW;
	const shared = `.meow-ui {
  --p-bg: ${c.bg};
  --p-fg: ${c.fg};
  --p-border: ${c.border};
  --p-accent: ${c.accent};
  --p-accent-fg: ${c.accentFg};
  box-sizing: border-box;
  margin: 0;
  background: var(--p-bg);
  color: var(--p-fg);
  border-style: solid;
  border-color: var(--p-border);
  border-width: ${design.borderW}px;
  border-left-width: ${left}px;
  border-radius: ${radius};
  padding: ${design.pad}px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: ${design.size}px;
  font-weight: ${design.weight};
  letter-spacing: ${track}em;
  text-transform: ${transform};
  line-height: 1.45;
  box-shadow: ${shadow};
  transition: border-color 160ms ease, transform 160ms ease;
}
.meow-ui:hover {
  border-color: var(--p-accent);
}
.meow-ui:focus-visible {
  outline: 1px solid var(--p-accent);
  outline-offset: 3px;
}
.meow-kicker,
.meow-title,
.meow-body {
  margin: 0;
  letter-spacing: inherit;
  text-transform: inherit;
}
.meow-kicker {
  color: var(--p-accent);
  font-size: 0.78em;
  font-weight: 700;
}
.meow-title {
  font-size: 1.35em;
  font-weight: 700;
  line-height: 1.2;
}
.meow-body {
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  max-width: 38em;
}
.meow-action {
  margin-top: 0.4em;
  background: var(--p-accent);
  color: var(--p-accent-fg);
  border: ${Math.max(1, design.borderW)}px solid var(--p-border);
  border-radius: ${radius};
  padding: 0.55em 0.9em;
  font: inherit;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}
.meow-action:hover { transform: translateY(-1px); }
.meow-input {
  display: block;
  width: 100%;
  margin-top: 0.45em;
  box-sizing: border-box;
  background: transparent;
  color: inherit;
  border: 1px solid var(--p-border);
  border-radius: ${radius};
  padding: 0.55em 0.7em;
  font: inherit;
  text-transform: none;
  letter-spacing: 0;
}
.meow-input:focus { outline: 1px solid var(--p-accent); }
.meow-display { font-size: 2.1em; line-height: 1.05; }
.meow-price {
  margin: 0.15em 0 0;
  font-size: 2em;
  font-weight: 700;
  color: var(--p-accent);
  letter-spacing: 0;
  text-transform: none;
}
.meow-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8em;
  width: min(100%, 40rem);
}
.meow-bar .meow-title { font-size: 1em; margin-right: auto; }
.meow-bar .meow-action,
.meow-bar .meow-body { margin-top: 0; }
a.meow-link {
  display: inline-block;
  background: transparent;
  border-width: 0 0 ${Math.max(1, design.borderW)}px;
  border-radius: 0;
  box-shadow: none;
  padding: 0.12em 0;
  text-decoration: none;
}`;
	const label = esc(design.label || "meow");
	const kicker = esc(design.kicker || "LAB");
	const title = esc(design.title || "Título");
	const body = esc(design.body || "");
	let html = "";
	if (design.kind === "boton") html = `<button class="meow-ui" type="button">${label}</button>`;
	else if (design.kind === "insignia") html = `<span class="meow-ui">${label}</span>`;
	else if (design.kind === "atajo") html = `<kbd class="meow-ui">${label}</kbd>`;
	else if (design.kind === "enlace") html = `<a class="meow-ui meow-link" href="#${label}">${label}</a>`;
	else if (design.kind === "alerta") html = `<div class="meow-ui" role="status">
  <strong class="meow-title">${title}</strong>
  <p class="meow-body">${body}</p>
</div>`;
	else if (design.kind === "campo") html = `<label class="meow-ui">
  <span class="meow-kicker">${title}</span>
  <input class="meow-input" type="text" placeholder="${label}" />
</label>`;
	else if (design.kind === "hero") html = `<section class="meow-ui">
  <p class="meow-kicker">${kicker}</p>
  <h1 class="meow-title meow-display">${title}</h1>
  <p class="meow-body">${body}</p>
  <button class="meow-action" type="button">${label}</button>
</section>`;
	else if (design.kind === "precio") html = `<article class="meow-ui">
  <p class="meow-kicker">${kicker}</p>
  <h2 class="meow-title">${title}</h2>
  <p class="meow-price">${label}</p>
  <p class="meow-body">${body}</p>
  <button class="meow-action" type="button">ELEGIR</button>
</article>`;
	else if (design.kind === "cita") html = `<blockquote class="meow-ui">
  <p class="meow-body">${body}</p>
  <footer class="meow-kicker">${title}</footer>
</blockquote>`;
	else if (design.kind === "barra") html = `<nav class="meow-ui meow-bar">
  <strong class="meow-title">${title}</strong>
  <span class="meow-kicker">${kicker}</span>
  <a class="meow-action" href="#">${label}</a>
</nav>`;
	else if (design.kind === "pie") html = `<footer class="meow-ui meow-bar">
  <p class="meow-body">${body}</p>
  <span class="meow-kicker">${kicker}</span>
</footer>`;
	else html = `<article class="meow-ui">
  <p class="meow-kicker">${kicker}</p>
  <h2 class="meow-title">${title}</h2>
  <p class="meow-body">${body}</p>
  <button class="meow-action" type="button">${label}</button>
</article>`;
	const css = `/* Meow Generador App · ${design.kind} */\n${shared}\n`;
	return {
		html,
		css,
		grade: c.grade,
		ratio: c.ratio
	};
}
function fullDocument(html, css) {
	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Meow Generador App</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0a120b;
      padding: 24px;
    }
${css.split("\n").map((line) => line ? `    ${line}` : line).join("\n")}
  </style>
</head>
<body>
  ${html.split("\n").join("\n  ")}
</body>
</html>
`;
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		try {
			const area = document.createElement("textarea");
			area.value = text;
			area.setAttribute("readonly", "");
			area.style.position = "fixed";
			area.style.left = "-9999px";
			document.body.appendChild(area);
			area.select();
			const ok = document.execCommand("copy");
			area.remove();
			return ok;
		} catch {
			return false;
		}
	}
}
function downloadText(filename, text, type = "text/plain;charset=utf-8") {
	downloadBlob(filename, new Blob([text], { type }));
}
function downloadBlob(filename, blob) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var STORE_KEY = "meow-gen-state";
var THEME_KEY = "meow-gen-theme";
var INITIAL = {
	swatches: INITIAL_SWATCHES,
	harmony: "analoga",
	prefix: "meow",
	theme: "green",
	lab: "paleta",
	active: 1,
	asciiText: "MEOW",
	asciiLayout: "gato",
	asciiColor: true,
	asciiMode: "linea",
	asciiSolid: 3,
	css: DEFAULT_CSS
};
function isOneOf(value, options) {
	return typeof value === "string" && options.includes(value);
}
function clamp(n, min, max, fallback) {
	return Math.min(max, Math.max(min, Math.round(typeof n === "number" && Number.isFinite(n) ? n : fallback)));
}
function clip(value, fallback, max) {
	if (typeof value !== "string") return fallback;
	return value.slice(0, max);
}
function sanitizeCss(value) {
	const raw = value && typeof value === "object" ? value : {};
	return {
		kind: isOneOf(raw.kind, CSS_KINDS.map((k) => k.id)) ? raw.kind : DEFAULT_CSS.kind,
		bg: clamp(raw.bg, 0, 4, DEFAULT_CSS.bg),
		border: clamp(raw.border, 0, 4, DEFAULT_CSS.border),
		accent: clamp(raw.accent, 0, 4, DEFAULT_CSS.accent),
		fg: raw.fg === "negro" || raw.fg === "blanco" || raw.fg === "auto" ? raw.fg : "auto",
		pad: clamp(raw.pad, 4, 48, DEFAULT_CSS.pad),
		radius: clamp(raw.radius, 0, 999, DEFAULT_CSS.radius),
		borderW: clamp(raw.borderW, 0, 6, DEFAULT_CSS.borderW),
		shadow: raw.shadow === "none" || raw.shadow === "dura" || raw.shadow === "glow" ? raw.shadow : "dura",
		uppercase: Boolean(raw.uppercase),
		weight: raw.weight === 500 ? 500 : 700,
		size: clamp(raw.size, 11, 32, DEFAULT_CSS.size),
		tracking: clamp(raw.tracking, 0, 24, DEFAULT_CSS.tracking),
		label: clip(raw.label, DEFAULT_CSS.label, 42),
		kicker: clip(raw.kicker, DEFAULT_CSS.kicker, 32),
		title: clip(raw.title, DEFAULT_CSS.title, 48),
		body: clip(raw.body, DEFAULT_CSS.body, 160)
	};
}
function sanitize(raw) {
	const data = raw && typeof raw === "object" ? raw : {};
	const swatches = Array.isArray(data.swatches) ? data.swatches : [];
	return {
		swatches: INITIAL_SWATCHES.map((fallback, i) => {
			const item = swatches[i];
			const hex = item && typeof item === "object" ? parseHex(String(item.hex ?? "")) : null;
			const locked = Boolean(item && typeof item === "object" && item.locked);
			return {
				hex: hex ?? fallback.hex,
				locked
			};
		}),
		harmony: isOneOf(data.harmony, HARMONIES.map((h) => h.id)) ? data.harmony : INITIAL.harmony,
		prefix: clip(data.prefix, "meow", 24) || "meow",
		theme: isOneOf(data.theme, [
			"green",
			"amber",
			"cyan",
			"mono",
			"dracula",
			"cappuccino"
		]) ? data.theme : "green",
		lab: isOneOf(data.lab, [
			"paleta",
			"ascii",
			"css",
			"svg",
			"tabla",
			"js",
			"git"
		]) ? data.lab : "paleta",
		active: clamp(data.active, 0, 4, 0),
		asciiText: clip(data.asciiText, "MEOW", 42),
		asciiLayout: isOneOf(data.asciiLayout, ASCII_LAYOUTS.map((l) => l.id)) ? data.asciiLayout : "gato",
		asciiColor: data.asciiColor !== false,
		asciiMode: isOneOf(data.asciiMode, [
			"solido",
			"linea",
			"caracter"
		]) ? data.asciiMode : "linea",
		asciiSolid: clamp(data.asciiSolid, 0, 4, 3),
		css: sanitizeCss(data.css)
	};
}
var LabContext = (0, import_react.createContext)(null);
function LabProvider({ children }) {
	const [state, setState] = (0, import_react.useState)({
		...INITIAL,
		help: false,
		notice: "LISTO",
		copiedId: null,
		ready: false
	});
	const stateRef = (0, import_react.useRef)(state);
	stateRef.current = state;
	const history = (0, import_react.useRef)([]);
	const copyTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let persisted = INITIAL;
		try {
			const raw = localStorage.getItem(STORE_KEY);
			if (raw) persisted = sanitize(JSON.parse(raw));
		} catch {
			persisted = INITIAL;
		}
		document.documentElement.setAttribute("data-theme", persisted.theme);
		setState((s) => ({
			...s,
			...persisted,
			ready: true
		}));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!state.ready) return;
		const { help: _help, notice: _notice, copiedId: _copied, ready: _ready, ...persisted } = state;
		localStorage.setItem(STORE_KEY, JSON.stringify(persisted));
		localStorage.setItem(THEME_KEY, persisted.theme);
		document.documentElement.setAttribute("data-theme", persisted.theme);
	}, [state]);
	const flash = (0, import_react.useCallback)((id, notice) => {
		if (copyTimer.current) window.clearTimeout(copyTimer.current);
		setState((s) => ({
			...s,
			copiedId: id,
			notice
		}));
		copyTimer.current = window.setTimeout(() => {
			setState((s) => s.copiedId === id ? {
				...s,
				copiedId: null
			} : s);
		}, 700);
	}, []);
	const copy = (0, import_react.useCallback)((id, text, notice) => {
		flash(id, notice);
		copyText(text).then((ok) => {
			if (!ok) flash(id, "NO SE PUDO COPIAR");
		});
	}, [flash]);
	const pushHistory = (swatches) => {
		history.current.push(swatches.map((s) => ({ ...s })));
		if (history.current.length > 30) history.current.shift();
	};
	const setLab = (lab) => setState((s) => ({
		...s,
		lab,
		notice: lab.toUpperCase()
	}));
	const setTheme = (theme) => setState((s) => ({
		...s,
		theme,
		notice: `TEMA ${theme.toUpperCase()}`
	}));
	const setHarmony = (harmony) => setState((s) => ({
		...s,
		harmony
	}));
	const cycleHarmony = (dir) => setState((s) => {
		const ids = HARMONIES.map((h) => h.id);
		const next = ids[(ids.indexOf(s.harmony) + dir + ids.length) % ids.length];
		return {
			...s,
			harmony: next,
			notice: `ARMONÍA ${next.toUpperCase()}`
		};
	});
	const setPrefix = (prefix) => setState((s) => ({
		...s,
		prefix: prefix.slice(0, 24)
	}));
	const setActive = (index) => setState((s) => ({
		...s,
		active: index
	}));
	const toggleLock = (index) => setState((s) => {
		const swatches = s.swatches.map((sw, i) => i === index ? {
			...sw,
			locked: !sw.locked
		} : sw);
		const locked = swatches[index].locked;
		return {
			...s,
			swatches,
			active: index,
			notice: locked ? `BLOQUEADA 0${index + 1}` : `LIBRE 0${index + 1}`
		};
	});
	const setLockAll = (locked) => setState((s) => ({
		...s,
		swatches: s.swatches.map((sw) => ({
			...sw,
			locked
		})),
		notice: locked ? "TODAS BLOQUEADAS" : "TODAS LIBRES"
	}));
	const setSwatchHex = (index, hex) => {
		const next = parseHex(hex);
		if (!next) return;
		setState((s) => {
			if (s.swatches[index].hex === next) return s;
			pushHistory(s.swatches);
			const swatches = s.swatches.map((sw, i) => i === index ? {
				hex: next,
				locked: true
			} : sw);
			return {
				...s,
				swatches,
				active: index,
				notice: `HEX 0${index + 1} · BLOQUEADA`
			};
		});
	};
	const randomize = () => setState((s) => {
		if (s.swatches.every((sw) => sw.locked)) return {
			...s,
			notice: "TODO BLOQUEADO"
		};
		pushHistory(s.swatches);
		return {
			...s,
			swatches: remix(s.swatches, s.harmony),
			notice: "PALETA NUEVA"
		};
	});
	const undo = () => {
		const prev = history.current.pop();
		if (!prev) {
			setState((s) => ({
				...s,
				notice: "NADA QUE DESHACER"
			}));
			return;
		}
		setState((s) => ({
			...s,
			swatches: prev,
			notice: "DESHECHO"
		}));
	};
	const resetPalette = () => setState((s) => {
		pushHistory(s.swatches);
		return {
			...s,
			swatches: INITIAL_SWATCHES.map((sw) => ({ ...sw })),
			harmony: "analoga",
			notice: "PALETA BASE"
		};
	});
	const setAsciiText = (asciiText) => setState((s) => ({
		...s,
		asciiText: asciiText.slice(0, 42)
	}));
	const setAsciiLayout = (asciiLayout) => setState((s) => ({
		...s,
		asciiLayout
	}));
	const setAsciiColor = (asciiColor) => setState((s) => ({
		...s,
		asciiColor,
		notice: asciiColor ? "COLOR ON" : "COLOR OFF"
	}));
	const setAsciiMode = (asciiMode) => setState((s) => ({
		...s,
		asciiMode
	}));
	const setAsciiSolid = (asciiSolid) => setState((s) => ({
		...s,
		asciiSolid
	}));
	const setKind = (kind) => setState((s) => ({
		...s,
		css: {
			...s.css,
			...KIND_PRESET[kind],
			kind
		},
		notice: `PIEZA ${kind.toUpperCase()}`
	}));
	const patchCss = (patch) => setState((s) => ({
		...s,
		css: sanitizeCss({
			...s.css,
			...patch
		})
	}));
	const toggleHelp = (open) => setState((s) => ({
		...s,
		help: open ?? !s.help
	}));
	const cssVars = () => paletteCss(stateRef.current.swatches.map((sw) => sw.hex), stateRef.current.prefix);
	const copyCssVars = () => copy("css-vars", cssVars(), "VARIABLES CSS COPIADAS");
	const copyActive = (format) => {
		const s = stateRef.current;
		const hex = s.swatches[s.active]?.hex ?? "#000000";
		const text = format === "rgb" ? formatRgb(hex) : format === "hsl" ? formatHsl(hex) : hex;
		copy(`active-${format}`, text, `COPIADO ${text}`);
	};
	const downloadPalette = () => {
		downloadText("meow-paleta.css", cssVars(), "text/css;charset=utf-8");
		setState((s) => ({
			...s,
			notice: "CSS DESCARGADO"
		}));
	};
	const asciiLines = () => renderAscii(stateRef.current.asciiText, stateRef.current.asciiLayout);
	const copyAscii = (colored) => {
		const s = stateRef.current;
		const lines = asciiLines();
		if (!lines.length) {
			setState((cur) => ({
				...cur,
				notice: "NADA QUE COPIAR"
			}));
			return;
		}
		const text = colored ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid) : lines.join("\n");
		copy(colored ? "ascii-ansi" : "ascii-plain", text, colored ? "ANSI COPIADO" : "ASCII COPIADO");
	};
	const downloadAscii = (colored) => {
		const s = stateRef.current;
		const lines = asciiLines();
		if (!lines.length) {
			setState((cur) => ({
				...cur,
				notice: "NADA QUE DESCARGAR"
			}));
			return;
		}
		const text = colored ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid) : lines.join("\n");
		downloadText(colored ? "meow-ascii-color.txt" : "meow-ascii.txt", `${text}\n`);
		setState((cur) => ({
			...cur,
			notice: colored ? "TXT ANSI" : "TXT PLANO"
		}));
	};
	const piece = () => buildPiece(stateRef.current.css, stateRef.current.swatches.map((sw) => sw.hex));
	const copyPiece = (part) => {
		const built = piece();
		const text = part === "html" ? built.html : part === "css" ? built.css : `${built.html}\n\n<style>\n${built.css}</style>\n`;
		const notice = part === "html" ? "HTML COPIADO" : part === "css" ? "CSS COPIADO" : "HTML+CSS COPIADO";
		copy(`piece-${part}`, text, notice);
	};
	const downloadPiece = () => {
		const built = piece();
		downloadText("meow-pieza.html", fullDocument(built.html, built.css), "text/html;charset=utf-8");
		setState((s) => ({
			...s,
			notice: "HTML DESCARGADO"
		}));
	};
	const note = (notice) => setState((s) => ({
		...s,
		notice
	}));
	(0, import_react.useEffect)(() => {
		function typingTarget(target) {
			if (!(target instanceof HTMLElement)) return false;
			const tag = target.tagName;
			return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
		}
		function onKey(event) {
			const s = stateRef.current;
			if (event.key === "Escape" && s.help) {
				setState((cur) => ({
					...cur,
					help: false
				}));
				return;
			}
			if ((event.key === "?" || event.key === "F1") && !typingTarget(event.target)) {
				event.preventDefault();
				setState((cur) => ({
					...cur,
					help: !cur.help
				}));
				return;
			}
			if (event.altKey && /^[1-7]$/.test(event.key)) {
				event.preventDefault();
				const next = [
					"paleta",
					"ascii",
					"css",
					"svg",
					"tabla",
					"js",
					"git"
				][Number(event.key) - 1];
				setState((cur) => ({
					...cur,
					lab: next,
					help: false,
					notice: next.toUpperCase()
				}));
				return;
			}
			if (s.help || typingTarget(event.target)) return;
			if (event.metaKey || event.ctrlKey) return;
			if (s.lab === "paleta") {
				if (event.key === " " || event.key === "r" || event.key === "R") {
					event.preventDefault();
					randomize();
					return;
				}
				if (/^[1-5]$/.test(event.key)) {
					event.preventDefault();
					toggleLock(Number(event.key) - 1);
					return;
				}
				if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
					event.preventDefault();
					const dir = event.key === "ArrowRight" ? 1 : -1;
					setState((cur) => ({
						...cur,
						active: (cur.active + dir + 5) % 5
					}));
					return;
				}
				if (event.key === "Enter" || event.key === "h" || event.key === "H") {
					event.preventDefault();
					copyActive("hex");
					return;
				}
				if (event.key === "u" || event.key === "U") {
					event.preventDefault();
					copyActive("rgb");
					return;
				}
				if (event.key === "s" || event.key === "S") {
					event.preventDefault();
					copyActive("hsl");
					return;
				}
				if (event.key === "c" || event.key === "C") {
					event.preventDefault();
					copyCssVars();
					return;
				}
				if (event.key === "z" || event.key === "Z") {
					event.preventDefault();
					undo();
					return;
				}
				if (event.key === "m" || event.key === "M") {
					event.preventDefault();
					cycleHarmony(1);
				}
			} else if (s.lab === "ascii") {
				if (event.key === "c" || event.key === "C") {
					event.preventDefault();
					copyAscii(false);
				} else if (event.key === "a" || event.key === "A") {
					event.preventDefault();
					copyAscii(true);
				} else if (event.key === "d" || event.key === "D") {
					event.preventDefault();
					downloadAscii(false);
				}
			} else if (s.lab === "css" && (event.key === "c" || event.key === "C")) {
				event.preventDefault();
				copyPiece("both");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [copy]);
	const value = {
		state,
		setLab,
		setTheme,
		setHarmony,
		cycleHarmony,
		setPrefix,
		setActive,
		toggleLock,
		setLockAll,
		setSwatchHex,
		randomize,
		undo,
		resetPalette,
		setAsciiText,
		setAsciiLayout,
		setAsciiColor,
		setAsciiMode,
		setAsciiSolid,
		setKind,
		patchCss,
		toggleHelp,
		copy,
		copyCssVars,
		copyActive,
		downloadPalette,
		copyAscii,
		downloadAscii,
		copyPiece,
		downloadPiece,
		note
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabContext.Provider, {
		value,
		children
	});
}
function useLab() {
	const ctx = (0, import_react.useContext)(LabContext);
	if (!ctx) throw new Error("useLab fuera de LabProvider");
	return ctx;
}
function themeColor(name, fallback) {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}
async function downloadAsciiPng(options) {
	const { lines } = options;
	if (!lines.length) return false;
	const scale = options.scale;
	const fontSize = 16 * scale;
	const font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
	try {
		await document.fonts.load(font);
	} catch {}
	const probe = document.createElement("canvas").getContext("2d");
	if (!probe) return false;
	probe.font = font;
	const textWidth = Math.max(...lines.map((line) => probe.measureText(line || " ").width), 0);
	const lineHeight = Math.round(fontSize * 1.2);
	const pad = 24 * scale;
	const bar = options.frame ? 40 * scale : 0;
	const width = Math.ceil(Math.max(textWidth + pad * 2, 280 * scale));
	const height = Math.ceil(bar + pad + lines.length * lineHeight + pad);
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return false;
	const bg = themeColor("--c-bg", "#0a120b");
	const fg = themeColor("--c-bright", "#b8ffd0");
	const dim = themeColor("--c-dim", "#00aa44");
	const accent = themeColor("--c-accent", "#00ffcc");
	const border = themeColor("--c-border", "#0c4a28");
	const status = themeColor("--c-status", "#040905");
	const ink = themeColor("--c-ink", "#020403");
	if (options.backdrop === "tema") {
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, width, height);
	} else if (options.backdrop === "muestra") {
		ctx.fillStyle = options.sample;
		ctx.fillRect(0, 0, width, height);
	}
	if (options.frame) {
		ctx.fillStyle = status;
		ctx.fillRect(0, 0, width, bar);
		ctx.strokeStyle = border;
		ctx.lineWidth = Math.max(2, scale);
		ctx.strokeRect(ctx.lineWidth, ctx.lineWidth, width - ctx.lineWidth * 2, height - ctx.lineWidth * 2);
		const dots = [
			dim,
			fg,
			accent
		];
		const radius = 5 * scale;
		dots.forEach((color, index) => {
			ctx.beginPath();
			ctx.fillStyle = color;
			ctx.arc(18 * scale + index * 16 * scale, bar / 2, radius, 0, Math.PI * 2);
			ctx.fill();
		});
		ctx.font = `700 ${12 * scale}px "JetBrains Mono", ui-monospace, monospace`;
		ctx.fillStyle = fg;
		ctx.textBaseline = "middle";
		ctx.fillText(options.title.slice(0, 42) || "MEOW ASCII", 72 * scale, bar / 2);
		ctx.beginPath();
		ctx.strokeStyle = border;
		ctx.moveTo(0, bar);
		ctx.lineTo(width, bar);
		ctx.stroke();
	}
	if (options.scan && options.backdrop !== "transparente") {
		ctx.fillStyle = ink;
		ctx.globalAlpha = .22;
		const step = 3 * scale;
		for (let y = 0; y < height; y += step) ctx.fillRect(0, y, width, Math.max(1, scale));
		ctx.globalAlpha = 1;
	}
	ctx.font = font;
	ctx.textBaseline = "top";
	lines.forEach((line, lineIndex) => {
		const y = bar + pad + lineIndex * lineHeight;
		if (!line) return;
		const colorAt = colorAtFactory(options.mode, options.colors, options.solid, lineIndex);
		const runs = options.colored ? paintLine(line, (index) => colorAt(index)) : [{
			text: line,
			color: null
		}];
		let x = pad;
		for (const run of runs) {
			ctx.fillStyle = run.color ?? fg;
			ctx.fillText(run.text, x, y);
			x += ctx.measureText(run.text).width;
		}
	});
	const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
	if (!blob) return false;
	downloadBlob("meow-ascii.png", blob);
	return true;
}
function AsciiPanel() {
	const lab = useLab();
	const { state } = lab;
	const lines = renderAscii(state.asciiText, state.asciiLayout);
	const colors = state.swatches.map((sw) => sw.hex);
	const [frame, setFrame] = (0, import_react.useState)(true);
	const [scan, setScan] = (0, import_react.useState)(true);
	const [backdrop, setBackdrop] = (0, import_react.useState)("tema");
	const [scale, setScale] = (0, import_react.useState)(3);
	const [title, setTitle] = (0, import_react.useState)("MEOW ASCII");
	const sample = colors[state.active] ?? colors[0] ?? "#0a120b";
	const stageStyle = backdrop === "muestra" ? { background: sample } : backdrop === "transparente" ? {
		backgroundColor: "#111111",
		backgroundImage: "linear-gradient(45deg, #2a2a2a 25%, transparent 25%), linear-gradient(-45deg, #2a2a2a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2a2a2a 75%), linear-gradient(-45deg, transparent 75%, #2a2a2a 75%)",
		backgroundSize: "16px 16px",
		backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0"
	} : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "ASCII.SH // BANNER",
			hint: "Clic en el bloque para copiar plano",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "TEXTO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: state.asciiText,
								maxLength: 42,
								spellCheck: false,
								onChange: (event) => lab.setAsciiText(event.target.value),
								className: fieldClass,
								placeholder: "MEOW"
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pb-2 text-xs text-dim",
						children: [state.asciiText.length, "/42"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: ASCII_LAYOUTS.map((layout) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiLayout === layout.id,
						onClick: () => lab.setAsciiLayout(layout.id),
						children: layout.label
					}, layout.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiColor,
						onClick: () => lab.setAsciiColor(!state.asciiColor),
						children: state.asciiColor ? "CON COLOR" : "SIN COLOR"
					}), [
						"linea",
						"caracter",
						"solido"
					].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiMode === mode,
						onClick: () => lab.setAsciiMode(mode),
						disabled: !state.asciiColor,
						children: mode === "linea" ? "POR LÍNEA" : mode === "caracter" ? "POR SIGNO" : "SÓLIDO"
					}, mode))]
				}),
				state.asciiColor && state.asciiMode === "solido" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: colors.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Color sólido ${index + 1}`,
						onClick: () => lab.setAsciiSolid(index),
						className: "size-11 border " + (state.asciiSolid === index ? "border-border-active" : "border-border"),
						style: { background: hex }
					}, hex + index))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
						" copiar plano",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "A" }),
						" copiar ANSI",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "D" }),
						" descargar txt"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "VISTA // MARCO DE LA APP",
			hint: lines.length ? `${lines.length} líneas` : "Escribe un texto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative border border-border " + (backdrop === "tema" ? "bg-bg" : ""),
					style: stageStyle,
					children: [
						frame ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 border-b border-border bg-status px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								"aria-hidden": true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-dim" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-fg" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-accent" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "min-w-0 truncate text-xs font-bold text-bright",
								children: title || "MEOW ASCII"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => lab.copyAscii(false),
							className: "block w-full overflow-x-auto p-3 text-left " + (state.copiedId === "ascii-plain" ? "meow-flash" : ""),
							children: lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-dim",
								children: "Nada que dibujar todavía."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "text-xs leading-none text-bright sm:text-sm",
								children: lines.map((line, lineIndex) => {
									if (!line) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\xA0" }, lineIndex);
									const colorAt = colorAtFactory(state.asciiMode, colors, state.asciiSolid, lineIndex);
									const runs = state.asciiColor ? paintLine(line, (i) => colorAt(i)) : [{
										text: line,
										color: null
									}];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: runs.map((run, runIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: run.color ? { color: run.color } : void 0,
										children: run.text
									}, runIndex)) }, lineIndex);
								})
							})
						}),
						scan && backdrop !== "transparente" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "art-scan",
							"aria-hidden": true
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "TÍTULO DEL MARCO",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: title,
							maxLength: 42,
							spellCheck: false,
							onChange: (event) => setTitle(event.target.value),
							className: fieldClass
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: frame,
							onClick: () => setFrame((value) => !value),
							children: frame ? "CON MARCO" : "SIN MARCO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: scan,
							onClick: () => setScan((value) => !value),
							children: scan ? "SCAN" : "SIN SCAN"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [[
						["tema", "FONDO TEMA"],
						["muestra", "MUESTRA"],
						["transparente", "TRANSPARENTE"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: backdrop === id,
						onClick: () => setBackdrop(id),
						children: label
					}, id)), [
						2,
						3,
						4
					].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						pressed: scale === value,
						onClick: () => setScale(value),
						children: [value, "×"]
					}, value))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "ascii-plain",
							onClick: () => lab.copyAscii(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "ascii-ansi",
							onClick: () => lab.copyAscii(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR ANSI"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: () => lab.downloadAscii(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "TXT"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: () => lab.downloadAscii(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "TXT COLOR"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: () => {
								downloadAsciiPng({
									lines,
									colors,
									mode: state.asciiMode,
									solid: state.asciiSolid,
									colored: state.asciiColor,
									frame,
									scan,
									backdrop,
									sample,
									scale,
									title
								}).then((ok) => lab.note(ok ? `PNG ${scale}×` : "NADA QUE DIBUJAR"));
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": true
								}),
								"PNG ",
								scale,
								"×"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-dim",
					children: "El PNG sale con el marco y el fondo que ves. 3× y 4× son alta resolución."
				})
			]
		})]
	});
}
function Stage$1({ html, css }) {
	const host = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
		root.innerHTML = `<style>:host{display:grid;place-items:center;min-height:220px;padding:20px;box-sizing:border-box}${css}</style>${html}`;
	}, [html, css]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: "min-h-56"
	});
}
function SlotRow$1({ label, value, hexes, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold tracking-wide text-dim",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `${label} muestra ${index + 1}`,
				"aria-pressed": value === index,
				onClick: () => onPick(index),
				className: "size-11 border " + (value === index ? "border-border-active" : "border-border"),
				style: { background: hex }
			}, `${label}-${index}`))
		})]
	});
}
function CssPanel() {
	const lab = useLab();
	const { state, patchCss } = lab;
	const design = state.css;
	const hexes = state.swatches.map((sw) => sw.hex);
	const piece = (0, import_react.useMemo)(() => buildPiece(design, hexes), [design, hexes]);
	const colors = resolveColors(design, hexes);
	function set(key, value) {
		patchCss({ [key]: value });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "VISTA PREVIA // LA PIEZA",
				hint: `${piece.ratio.toFixed(1)}:1 ${piece.grade}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border border-border bg-bg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage$1, {
						html: piece.html,
						css: piece.css
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-dim",
					children: [
						"El diseño manda. El código de abajo es exactamente esta pieza",
						piece.grade === "NO" ? " · el texto no llega a AA" : ` · contraste ${piece.grade}`,
						"."
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "CONTROLES",
				hint: "Se reescribe al vuelo",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: CSS_KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: design.kind === kind.id,
						onClick: () => lab.setKind(kind.id),
						children: kind.label
					}, kind.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow$1, {
							label: "FONDO",
							value: design.bg,
							hexes,
							onPick: (bg) => set("bg", bg)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow$1, {
							label: "BORDE",
							value: design.border,
							hexes,
							onPick: (border) => set("border", border)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow$1, {
							label: "ACENTO",
							value: design.accent,
							hexes,
							onPick: (accent) => set("accent", accent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								["auto", "TEXTO AUTO"],
								["negro", "NEGRO"],
								["blanco", "BLANCO"]
							].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.fg === id,
								onClick: () => set("fg", id),
								children: label
							}, id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-dim",
							children: [
								"Texto resuelto ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-bright",
									children: colors.fg
								}),
								" · ",
								"acento ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-bright",
									children: colors.accentFg
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `RELLENO ${design.pad}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 4,
								max: 40,
								value: design.pad,
								onChange: (event) => set("pad", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `RADIO ${design.radius}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 32,
								value: Math.min(design.radius, 32),
								onChange: (event) => set("radius", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.radius === 999,
								onClick: () => set("radius", design.radius === 999 ? 0 : 999),
								children: "PÍLDORA"
							}), [
								["none", "SIN SOMBRA"],
								["dura", "SOMBRA DURA"],
								["glow", "GLOW"]
							].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.shadow === id,
								onClick: () => set("shadow", id),
								children: label
							}, id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `BORDE ${design.borderW}PX`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 6,
								value: design.borderW,
								onChange: (event) => set("borderW", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `TAMAÑO ${design.size}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 11,
								max: 28,
								value: design.size,
								onChange: (event) => set("size", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.uppercase,
								onClick: () => set("uppercase", !design.uppercase),
								children: "MAYÚSCULAS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.weight === 700,
								onClick: () => set("weight", design.weight === 700 ? 500 : 700),
								children: design.weight === 700 ? "NEGRITA" : "MEDIA"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: design.kind === "tarjeta" ? "BOTÓN" : "ETIQUETA",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.label,
								onChange: (event) => set("label", event.target.value),
								className: fieldClass
							})
						}),
						design.kind === "tarjeta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "KICKER",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.kicker,
								onChange: (event) => set("kicker", event.target.value),
								className: fieldClass
							})
						}) : null,
						design.kind === "tarjeta" || design.kind === "alerta" || design.kind === "campo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "TÍTULO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.title,
								onChange: (event) => set("title", event.target.value),
								className: fieldClass
							})
						}) : null,
						design.kind === "tarjeta" || design.kind === "alerta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "CUERPO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: design.body,
								rows: 3,
								onChange: (event) => set("body", event.target.value),
								className: fieldClass + " resize-y"
							})
						}) : null
					]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "CÓDIGO // HTML + CSS",
			hint: "Sale de la vista, no al revés",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-html",
							onClick: () => lab.copyPiece("html"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR HTML"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-css",
							onClick: () => lab.copyPiece("css"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR CSS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-both",
							onClick: () => lab.copyPiece("both"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "AMBOS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: lab.downloadPiece,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "DESCARGAR HTML"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copiar HTML+CSS cuando no estás escribiendo"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid min-w-0 gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright",
						children: piece.html
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "max-h-80 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-fg",
						children: piece.css
					})]
				})
			]
		})]
	});
}
var KIT_DEFAULTS = {
	name: "Meow App",
	slug: "meow-app",
	appId: "app.meow.generador",
	version: "1.0.0",
	versionCode: "1",
	description: "Aplicación lista para compilar en GitHub Actions.",
	maintainer: "Meow Lab",
	email: "dev@example.com",
	repo: "usuario/meow-app",
	license: "MIT",
	minSdk: "24"
};
var AMP = "&";
function xml(value) {
	return value.replaceAll(AMP, "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
function cleanSlug(value) {
	return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "meow-app";
}
function cleanId(value) {
	const parts = value.split(".").map((part) => part.replace(/[^A-Za-z0-9_]/g, "")).filter(Boolean).map((part) => /^[0-9]/.test(part) ? `a${part}` : part);
	return parts.length ? parts.join(".") : "app.meow.generador";
}
function cleanVersion(value) {
	const parts = value.split(".").map((part) => part.replace(/[^0-9]/g, "")).filter(Boolean).slice(0, 3);
	while (parts.length < 3) parts.push("0");
	return parts.join(".");
}
function cleanInt(value, fallback) {
	return value.replace(/[^0-9]/g, "") || fallback;
}
function repoPath(value) {
	return value.replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "").replace(/[^A-Za-z0-9._/-]/g, "").replace(/^\/+|\/+$/g, "") || "usuario/meow-app";
}
function normalizeMeta(meta) {
	return {
		name: meta.name.replaceAll("\n", " ").trim().slice(0, 60) || KIT_DEFAULTS.name,
		slug: cleanSlug(meta.slug || meta.name),
		appId: cleanId(meta.appId),
		version: cleanVersion(meta.version),
		versionCode: cleanInt(meta.versionCode, "1"),
		description: meta.description.replaceAll("\n", " ").trim().slice(0, 180) || KIT_DEFAULTS.description,
		maintainer: meta.maintainer.replaceAll("\n", " ").trim().slice(0, 60) || KIT_DEFAULTS.maintainer,
		email: meta.email.replace(/[^A-Za-z0-9._%+\-@]/g, "").slice(0, 80) || KIT_DEFAULTS.email,
		repo: repoPath(meta.repo),
		license: meta.license.replace(/[^A-Za-z0-9 .+_-]/g, "").trim().slice(0, 24) || "MIT",
		minSdk: cleanInt(meta.minSdk, "24")
	};
}
function buildKit(raw) {
	const m = normalizeMeta(raw);
	const pkgPath = m.appId.replaceAll(".", "/");
	const url = `https://github.com/${m.repo}`;
	const debVersion = `${m.version}-1`;
	const desktop = `${m.slug}.desktop`;
	const androidYml = `name: Android APK

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  apk:
    name: Compilar APK
    runs-on: ubuntu-latest
    steps:
      - name: Código
        uses: actions/checkout@v4

      - name: Java 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "17"

      - name: Android SDK
        uses: android-actions/setup-android@v3

      - name: Plataforma y build-tools
        run: |
          sdkmanager --install "platforms;android-35" "build-tools;35.0.0"

      - name: Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: "8.11.1"

      - name: assembleRelease
        working-directory: android
        run: gradle assembleRelease --no-daemon

      - name: Subir APK
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-apk
          path: android/app/build/outputs/apk/release/*.apk
          if-no-files-found: error
`;
	const linuxYml = `name: Linux

# Debian y Ubuntu comparten el .deb.
# Fedora (y openSUSE) reciben el .rpm.
# Arch Linux se construye dentro de un contenedor oficial.

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  debian:
    name: Debian / Ubuntu
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${m.slug} packaging/linux/main.c
      - name: Empaquetar .deb
        run: |
          rm -rf debroot
          mkdir -p debroot/DEBIAN debroot/usr/bin debroot/usr/share/applications
          install -m 755 ${m.slug} "debroot/usr/bin/${m.slug}"
          install -m 644 "packaging/linux/${desktop}" "debroot/usr/share/applications/${desktop}"
          install -m 644 packaging/debian/control debroot/DEBIAN/control
          dpkg-deb --root-owner-group --build debroot "${m.slug}_${debVersion}_amd64.deb"
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-deb
          path: ${m.slug}_${debVersion}_amd64.deb

  fedora:
    name: Fedora
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${m.slug} packaging/linux/main.c
      - name: Herramientas RPM
        run: |
          sudo apt-get update
          sudo apt-get install -y rpm
      - name: Empaquetar .rpm
        run: |
          mkdir -p rpmbuild/{BUILD,BUILDROOT,RPMS,SOURCES,SPECS,SRPMS}
          rpmbuild -bb packaging/fedora/${m.slug}.spec \\
            --define "_topdir $PWD/rpmbuild" \\
            --define "binary $PWD/${m.slug}" \\
            --define "desktop $PWD/packaging/linux/${desktop}"
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-rpm
          path: rpmbuild/RPMS/**/*.rpm

  arch:
    name: Arch Linux
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: makepkg en Arch
        run: |
          docker run --rm -v "$PWD":/src -w /src archlinux:base-devel bash -lc '
            pacman-key --init
            pacman-key --populate archlinux
            pacman -Syu --noconfirm
            pacman -S --noconfirm base-devel sudo
            useradd -m builder
            echo "builder ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers
            cp packaging/linux/main.c packaging/arch/main.c
            cp packaging/linux/${desktop} packaging/arch/${desktop}
            chown -R builder packaging/arch
            su builder -c "cd packaging/arch && makepkg -sf --noconfirm"
          '
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-arch
          path: packaging/arch/*.pkg.tar.*
`;
	const windowsYml = `name: Windows

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  windows:
    name: Compilar exe
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4

      - name: .NET 8
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: "8.0.x"

      - name: Publicar
        run: dotnet publish packaging/windows/${pascal(m.slug)}.csproj -c Release -o dist/windows

      - name: Subir exe
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-windows
          path: dist/windows/**
`;
	const macosYml = `name: macOS

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  macos:
    name: Compilar .app
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4

      - name: Compilar
        run: clang -O2 -o ${m.slug} packaging/linux/main.c

      - name: Armar bundle
        run: |
          APP="${m.name}.app"
          mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
          cp ${m.slug} "$APP/Contents/MacOS/${m.slug}"
          chmod +x "$APP/Contents/MacOS/${m.slug}"
          cp packaging/macos/Info.plist "$APP/Contents/Info.plist"
          ditto -c -k --keepParent "$APP" "${m.slug}-macos.zip"

      - name: Subir .app
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-macos
          path: ${m.slug}-macos.zip
`;
	const manifestJson = `{
  "name": ${JSON.stringify(m.name)},
  "short_name": ${JSON.stringify(m.name.slice(0, 12))},
  "id": "/",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#0a120b",
  "theme_color": "#00ff66",
  "lang": "es",
  "description": ${JSON.stringify(m.description)}
}
`;
	const androidManifest = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application
        android:allowBackup="true"
        android:icon="@android:drawable/sym_def_app_icon"
        android:label="${xml(m.name)}"
        android:supportsRtl="true"
        android:theme="@android:style/Theme.DeviceDefault">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`;
	const gradleSettings = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = ${JSON.stringify(m.slug)}
include(":app")
`;
	const gradleRoot = `plugins {
    id("com.android.application") version "8.7.3" apply false
    id("org.jetbrains.kotlin.android") version "2.0.21" apply false
}
`;
	const gradleApp = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "${m.appId}"
    compileSdk = 35

    defaultConfig {
        applicationId = "${m.appId}"
        minSdk = ${m.minSdk}
        targetSdk = 35
        versionCode = ${m.versionCode}
        versionName = "${m.version}"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}
`;
	const gradleProps = `org.gradle.jvmargs=-Xmx2g -Dfile.encoding=UTF-8
android.useAndroidX=true
android.nonTransitiveRClass=true
`;
	const activity = `package ${m.appId}

import android.app.Activity
import android.os.Bundle
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(TextView(this).apply {
            text = ${JSON.stringify(m.name)}
            textSize = 22f
            setPadding(48, 48, 48, 48)
        })
    }
}
`;
	const mainC = `#include <stdio.h>

int main(void) {
    puts(${JSON.stringify(m.name)});
    return 0;
}
`;
	const desktopFile = `[Desktop Entry]
Type=Application
Name=${m.name}
Comment=${m.description}
Exec=${m.slug}
Terminal=false
Categories=Utility;
`;
	const control = `Package: ${m.slug}
Version: ${debVersion}
Section: utils
Priority: optional
Architecture: amd64
Maintainer: ${m.maintainer} <${m.email}>
Description: ${m.name}
 ${m.description}
`;
	const spec = `Name: ${m.slug}
Version: ${m.version}
Release: 1
Summary: ${m.description}
License: ${m.license}
URL: ${url}
BuildArch: x86_64

%description
${m.description}

%prep

%build

%install
rm -rf %{buildroot}
install -D -m 755 %{binary} %{buildroot}%{_bindir}/${m.slug}
install -D -m 644 %{desktop} %{buildroot}%{_datadir}/applications/${desktop}

%files
%{_bindir}/${m.slug}
%{_datadir}/applications/${desktop}
`;
	const pkgbuild = `pkgname=${m.slug}
pkgver=${m.version}
pkgrel=1
pkgdesc=${JSON.stringify(m.description)}
arch=('x86_64')
url=${JSON.stringify(url)}
license=('${m.license}')
source=('main.c' '${desktop}')
sha256sums=('SKIP' 'SKIP')

build() {
  gcc -O2 -o "$pkgname" main.c
}

package() {
  install -Dm755 "$pkgname" "$pkgdir/usr/bin/$pkgname"
  install -Dm644 "${desktop}" "$pkgdir/usr/share/applications/${desktop}"
}
`;
	const appManifest = `<?xml version="1.0" encoding="utf-8"?>
<assembly manifestVersion="1.0" xmlns="urn:schemas-microsoft-com:asm.v1">
  <assemblyIdentity version="${m.version}.0" name="${xml(m.slug)}" />
  <description>${xml(m.description)}</description>
  <compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1">
    <application>
      <supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}" />
    </application>
  </compatibility>
  <application xmlns="urn:schemas-microsoft-com:asm.v3">
    <windowsSettings>
      <longPathAware xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">true</longPathAware>
    </windowsSettings>
  </application>
</assembly>
`;
	const csprojName = pascal(m.slug);
	const csproj = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <AssemblyName>${xml(m.slug)}</AssemblyName>
    <Version>${xml(m.version)}</Version>
    <Product>${xml(m.name)}</Product>
    <Company>${xml(m.maintainer)}</Company>
    <Description>${xml(m.description)}</Description>
    <ApplicationManifest>app.manifest</ApplicationManifest>
  </PropertyGroup>
</Project>
`;
	const program = `Console.WriteLine(${JSON.stringify(m.name)});
`;
	const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>${xml(m.name)}</string>
  <key>CFBundleDisplayName</key>
  <string>${xml(m.name)}</string>
  <key>CFBundleIdentifier</key>
  <string>${xml(m.appId)}</string>
  <key>CFBundleExecutable</key>
  <string>${xml(m.slug)}</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>${xml(m.version)}</string>
  <key>CFBundleVersion</key>
  <string>${xml(m.versionCode)}</string>
  <key>LSMinimumSystemVersion</key>
  <string>11.0</string>
</dict>
</plist>
`;
	return [
		file("android-yml", ".github/workflows/android-apk.yml", "ANDROID", "workflow", "Workflow APK", androidYml),
		file("android-manifest", "android/app/src/main/AndroidManifest.xml", "ANDROID", "manifest", "AndroidManifest", androidManifest),
		file("gradle-settings", "android/settings.gradle.kts", "ANDROID", "build", "settings.gradle.kts", gradleSettings),
		file("gradle-root", "android/build.gradle.kts", "ANDROID", "build", "build.gradle.kts raíz", gradleRoot),
		file("gradle-app", "android/app/build.gradle.kts", "ANDROID", "build", "build.gradle.kts app", gradleApp),
		file("gradle-props", "android/gradle.properties", "ANDROID", "build", "gradle.properties", gradleProps),
		file("activity", `android/app/src/main/kotlin/${pkgPath}/MainActivity.kt`, "ANDROID", "code", "MainActivity.kt", activity),
		file("linux-yml", ".github/workflows/linux.yml", "LINUX", "workflow", "Workflow Linux", linuxYml),
		file("main-c", "packaging/linux/main.c", "LINUX", "code", "main.c", mainC),
		file("desktop", `packaging/linux/${desktop}`, "LINUX", "manifest", "Archivo .desktop", desktopFile),
		file("control", "packaging/debian/control", "LINUX", "build", "Debian / Ubuntu control", control),
		file("spec", `packaging/fedora/${m.slug}.spec`, "LINUX", "build", "Fedora .spec", spec),
		file("pkgbuild", "packaging/arch/PKGBUILD", "LINUX", "build", "Arch PKGBUILD", pkgbuild),
		file("windows-yml", ".github/workflows/windows.yml", "WINDOWS", "workflow", "Workflow Windows", windowsYml),
		file("win-manifest", "packaging/windows/app.manifest", "WINDOWS", "manifest", "app.manifest", appManifest),
		file("csproj", `packaging/windows/${csprojName}.csproj`, "WINDOWS", "build", "Proyecto .NET", csproj),
		file("program", "packaging/windows/Program.cs", "WINDOWS", "code", "Program.cs", program),
		file("macos-yml", ".github/workflows/macos.yml", "MACOS", "workflow", "Workflow macOS", macosYml),
		file("info-plist", "packaging/macos/Info.plist", "MACOS", "manifest", "Info.plist", infoPlist),
		file("web-manifest", "manifest.json", "REPO", "manifest", "manifest.json", manifestJson)
	];
}
function pascal(slug) {
	const name = slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
	return /^[0-9]/.test(name) ? `App${name}` : name || "MeowApp";
}
function file(id, path, group, kind, title, body) {
	return {
		id,
		path,
		group,
		kind,
		title,
		body: body.endsWith("\n") ? body : `${body}\n`
	};
}
function crc32(data) {
	let crc = 4294967295;
	for (let i = 0; i < data.length; i++) {
		crc ^= data[i];
		for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? crc >>> 1 ^ 3988292384 : crc >>> 1;
	}
	return (crc ^ 4294967295) >>> 0;
}
function u16(view, offset, value) {
	view.setUint16(offset, value, true);
}
function u32(view, offset, value) {
	view.setUint32(offset, value, true);
}
function zipStore(files) {
	const enc = new TextEncoder();
	const locals = [];
	const central = [];
	let offset = 0;
	for (const file of files) {
		const name = enc.encode(file.name.replaceAll("\\", "/"));
		const data = enc.encode(file.text);
		const crc = crc32(data);
		const local = new Uint8Array(30 + name.length);
		const view = new DataView(local.buffer);
		u32(view, 0, 67324752);
		u16(view, 4, 20);
		u32(view, 14, crc);
		u32(view, 18, data.length);
		u32(view, 22, data.length);
		u16(view, 26, name.length);
		local.set(name, 30);
		locals.push(local, data);
		const cen = new Uint8Array(46 + name.length);
		const cv = new DataView(cen.buffer);
		u32(cv, 0, 33639248);
		u16(cv, 4, 20);
		u16(cv, 6, 20);
		u32(cv, 16, crc);
		u32(cv, 20, data.length);
		u32(cv, 24, data.length);
		u16(cv, 28, name.length);
		u32(cv, 42, offset);
		cen.set(name, 46);
		central.push(cen);
		offset += local.length + data.length;
	}
	const centralSize = central.reduce((sum, part) => sum + part.length, 0);
	const end = /* @__PURE__ */ new Uint8Array(22);
	const ev = new DataView(end.buffer);
	u32(ev, 0, 101010256);
	u16(ev, 8, files.length);
	u16(ev, 10, files.length);
	u32(ev, 12, centralSize);
	u32(ev, 16, offset);
	const chunks = [
		...locals,
		...central,
		end
	].map((part) => part.buffer.slice(part.byteOffset, part.byteOffset + part.byteLength));
	return new Blob(chunks, { type: "application/zip" });
}
var FILTERS = [
	"TODO",
	"YML",
	"ANDROID",
	"LINUX",
	"WINDOWS",
	"MACOS",
	"MANIFIESTOS"
];
function visible(file, filter) {
	if (filter === "TODO") return true;
	if (filter === "YML") return file.kind === "workflow";
	if (filter === "MANIFIESTOS") return file.kind === "manifest";
	return file.group === filter;
}
function GitPanel() {
	const lab = useLab();
	const [meta, setMeta] = (0, import_react.useState)(KIT_DEFAULTS);
	const [filter, setFilter] = (0, import_react.useState)("TODO");
	const [active, setActive] = (0, import_react.useState)("android-yml");
	const [edits, setEdits] = (0, import_react.useState)({});
	const files = (0, import_react.useMemo)(() => buildKit(meta), [meta]);
	const shown = files.filter((file) => visible(file, filter));
	const current = shown.find((file) => file.id === active) ?? shown[0] ?? files[0];
	const text = edits[current.id] ?? current.body;
	const edited = edits[current.id] !== void 0 && edits[current.id] !== current.body;
	function patch(key, value) {
		setMeta((prev) => ({
			...prev,
			[key]: value
		}));
	}
	function choose(file) {
		setActive(file.id);
		lab.note(file.path);
	}
	function copyFile() {
		lab.copy("git-file", text, `COPIADO ${current.path}`);
	}
	function downloadFile() {
		const base = current.path.split("/").pop() || "archivo.txt";
		downloadText(base, text);
		lab.note(`DESCARGADO ${base}`);
	}
	function downloadKit() {
		const blob = zipStore(files.map((file) => ({
			name: file.path,
			text: edits[file.id] ?? file.body
		})));
		downloadBlob(`${meta.slug || "meow-app"}-github.zip`, blob);
		lab.note("KIT ZIP");
	}
	(0, import_react.useEffect)(() => {
		function typing(target) {
			return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
		}
		function onKey(event) {
			if (lab.state.lab !== "git" || typing(event.target)) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key === "c" || event.key === "C") {
				event.preventDefault();
				lab.copy("git-file", text, `COPIADO ${current.path}`);
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		lab,
		text,
		current.path
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "GIT.SH // DATOS DEL PROYECTO",
				hint: "Los YAML y los manifiestos salen de aquí",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "NOMBRE",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.name,
								onChange: (event) => patch("name", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "SLUG / BINARIO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.slug,
								spellCheck: false,
								onChange: (event) => patch("slug", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "APPLICATION ID",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.appId,
								spellCheck: false,
								onChange: (event) => patch("appId", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "REPOSITORIO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.repo,
								spellCheck: false,
								onChange: (event) => patch("repo", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "VERSIÓN",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.version,
								onChange: (event) => patch("version", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "VERSION CODE",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.versionCode,
								onChange: (event) => patch("versionCode", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "MIN SDK",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.minSdk,
								onChange: (event) => patch("minSdk", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "LICENCIA",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.license,
								onChange: (event) => patch("license", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "MANTENEDOR",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.maintainer,
								onChange: (event) => patch("maintainer", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "EMAIL",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meta.email,
								onChange: (event) => patch("email", event.target.value),
								className: fieldClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "DESCRIPCIÓN",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: meta.description,
									onChange: (event) => patch("description", event.target.value),
									className: fieldClass
								})
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "ARCHIVOS // WORKFLOWS Y DEPENDENCIAS",
				hint: "Pon cada uno en la ruta que indica el editor",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: filter === item,
							onClick: () => setFilter(item),
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: shown.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							pressed: file.id === current.id,
							onClick: () => choose(file),
							children: [file.title.toUpperCase(), edits[file.id] !== void 0 && edits[file.id] !== file.body ? " *" : ""]
						}, file.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-dim",
						children: "Android genera un APK. Linux cubre Debian, Ubuntu, Fedora y Arch. Windows publica un exe. macOS arma un .app."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: current.title.toUpperCase(),
				hint: edited ? "EDITADO A MANO" : kindLabel(current.kind),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 break-all text-xs font-bold text-accent",
						children: current.path
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: text,
						spellCheck: false,
						rows: 18,
						"aria-label": current.path,
						onChange: (event) => setEdits((prev) => ({
							...prev,
							[current.id]: event.target.value
						})),
						className: fieldClass + " min-h-64 resize-y leading-relaxed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: lab.state.copiedId === "git-file",
								onClick: copyFile,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "COPIAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: downloadFile,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": true
								}), "DESCARGAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: downloadKit,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": true
								}), "ZIP DEL KIT"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								disabled: !edited,
								onClick: () => setEdits((prev) => {
									const next = { ...prev };
									delete next[current.id];
									return next;
								}),
								children: "RESTAURAR"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copia el archivo si no estás escribiendo"]
					})
				]
			})
		]
	});
}
function kindLabel(kind) {
	if (kind === "workflow") return "GITHUB ACTIONS";
	if (kind === "manifest") return "MANIFIESTO";
	if (kind === "build") return "DEPENDENCIA DE COMPILACIÓN";
	return "CÓDIGO QUE COMPILA EL WORKFLOW";
}
var JS_SNIPPETS = [
	{
		id: "audio",
		group: "MEDIA",
		title: "Reproducir audio",
		hint: "Efecto o clip corto",
		fields: [{
			key: "url",
			label: "URL",
			kind: "text",
			initial: "https://ejemplo.com/efecto.mp3"
		}, {
			key: "volumen",
			label: "VOLUMEN",
			kind: "number",
			initial: "0.8"
		}]
	},
	{
		id: "audio-clic",
		group: "MEDIA",
		title: "Audio al clic",
		hint: "Suena al pulsar un botón",
		fields: [
			{
				key: "selector",
				label: "SELECTOR",
				kind: "text",
				initial: "#play"
			},
			{
				key: "url",
				label: "URL",
				kind: "text",
				initial: "https://ejemplo.com/efecto.mp3"
			},
			{
				key: "volumen",
				label: "VOLUMEN",
				kind: "number",
				initial: "1"
			}
		]
	},
	{
		id: "musica",
		group: "MEDIA",
		title: "Reproducir música",
		hint: "Pista con volumen y bucle",
		fields: [
			{
				key: "url",
				label: "URL",
				kind: "text",
				initial: "https://ejemplo.com/pista.mp3"
			},
			{
				key: "volumen",
				label: "VOLUMEN",
				kind: "number",
				initial: "0.6"
			},
			{
				key: "bucle",
				label: "BUCLE",
				kind: "bool",
				initial: "true"
			}
		]
	},
	{
		id: "pistas",
		group: "MEDIA",
		title: "Lista de pistas",
		hint: "Pasa a la siguiente al terminar",
		fields: [{
			key: "pistas",
			label: "URLS",
			kind: "text",
			initial: "https://ejemplo.com/a.mp3, https://ejemplo.com/b.mp3"
		}, {
			key: "volumen",
			label: "VOLUMEN",
			kind: "number",
			initial: "0.7"
		}]
	},
	{
		id: "imagen",
		group: "MEDIA",
		title: "Añadir imagen",
		hint: "Crea un img y lo inserta",
		fields: [
			{
				key: "url",
				label: "URL",
				kind: "text",
				initial: "https://ejemplo.com/foto.png"
			},
			{
				key: "alt",
				label: "ALT",
				kind: "text",
				initial: "Foto"
			},
			{
				key: "ancho",
				label: "ANCHO",
				kind: "number",
				initial: "320"
			},
			{
				key: "destino",
				label: "DESTINO",
				kind: "text",
				initial: "#galeria"
			}
		]
	},
	{
		id: "video",
		group: "MEDIA",
		title: "Añadir video",
		hint: "Video con controles",
		fields: [
			{
				key: "url",
				label: "URL",
				kind: "text",
				initial: "https://ejemplo.com/clip.mp4"
			},
			{
				key: "ancho",
				label: "ANCHO",
				kind: "number",
				initial: "480"
			},
			{
				key: "destino",
				label: "DESTINO",
				kind: "text",
				initial: "#escena"
			}
		]
	},
	{
		id: "elemento",
		group: "PÁGINA",
		title: "Crear elemento",
		hint: "Etiqueta, texto y dónde va",
		fields: [
			{
				key: "etiqueta",
				label: "ETIQUETA",
				kind: "text",
				initial: "p"
			},
			{
				key: "texto",
				label: "TEXTO",
				kind: "text",
				initial: "Hola"
			},
			{
				key: "destino",
				label: "DESTINO",
				kind: "text",
				initial: "body"
			}
		]
	},
	{
		id: "clase",
		group: "PÁGINA",
		title: "Alternar clase",
		hint: "classList.toggle",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: ".tarjeta"
		}, {
			key: "clase",
			label: "CLASE",
			kind: "text",
			initial: "activa"
		}]
	},
	{
		id: "color",
		group: "PÁGINA",
		title: "Cambiar color",
		hint: "Fondo de un nodo",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "body"
		}, {
			key: "color",
			label: "COLOR",
			kind: "text",
			initial: "#3DFF8A"
		}]
	},
	{
		id: "scroll",
		group: "PÁGINA",
		title: "Scroll suave",
		hint: "Lleva la vista a un nodo",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "#inicio"
		}]
	},
	{
		id: "copiar",
		group: "DATOS",
		title: "Copiar texto",
		hint: "Clipboard",
		fields: [{
			key: "texto",
			label: "TEXTO",
			kind: "text",
			initial: "Hola"
		}]
	},
	{
		id: "descargar",
		group: "DATOS",
		title: "Descargar archivo",
		hint: "Enlace con download",
		fields: [{
			key: "url",
			label: "URL",
			kind: "text",
			initial: "https://ejemplo.com/archivo.png"
		}, {
			key: "nombre",
			label: "NOMBRE",
			kind: "text",
			initial: "archivo.png"
		}]
	},
	{
		id: "guardar",
		group: "DATOS",
		title: "Guardar dato",
		hint: "localStorage.setItem",
		fields: [{
			key: "clave",
			label: "CLAVE",
			kind: "text",
			initial: "meow"
		}, {
			key: "valor",
			label: "VALOR",
			kind: "text",
			initial: "listo"
		}]
	},
	{
		id: "leer",
		group: "DATOS",
		title: "Leer dato",
		hint: "localStorage.getItem",
		fields: [{
			key: "clave",
			label: "CLAVE",
			kind: "text",
			initial: "meow"
		}]
	},
	{
		id: "json",
		group: "DATOS",
		title: "Pedir JSON",
		hint: "fetch y response.json",
		fields: [{
			key: "url",
			label: "URL",
			kind: "text",
			initial: "https://ejemplo.com/datos.json"
		}]
	},
	{
		id: "tecla",
		group: "EVENTOS",
		title: "Detectar tecla",
		hint: "keydown",
		fields: [{
			key: "tecla",
			label: "TECLA",
			kind: "text",
			initial: "Enter"
		}, {
			key: "mensaje",
			label: "MENSAJE",
			kind: "text",
			initial: "Tecla pulsada"
		}]
	},
	{
		id: "timer",
		group: "EVENTOS",
		title: "Temporizador",
		hint: "setTimeout",
		fields: [{
			key: "ms",
			label: "MS",
			kind: "number",
			initial: "1500"
		}, {
			key: "mensaje",
			label: "MENSAJE",
			kind: "text",
			initial: "Listo"
		}]
	},
	{
		id: "aviso",
		group: "EVENTOS",
		title: "Notificación",
		hint: "Pide permiso y avisa",
		fields: [{
			key: "titulo",
			label: "TÍTULO",
			kind: "text",
			initial: "Meow"
		}, {
			key: "mensaje",
			label: "MENSAJE",
			kind: "text",
			initial: "Paleta lista"
		}]
	},
	{
		id: "debounce",
		group: "AVANZADO",
		title: "Debounce",
		hint: "Espera a que dejes de escribir",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "#buscar"
		}, {
			key: "ms",
			label: "MS",
			kind: "number",
			initial: "300"
		}]
	},
	{
		id: "throttle",
		group: "AVANZADO",
		title: "Throttle",
		hint: "Como máximo una vez por intervalo",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "#lienzo"
		}, {
			key: "ms",
			label: "MS",
			kind: "number",
			initial: "120"
		}]
	},
	{
		id: "reintento",
		group: "AVANZADO",
		title: "Fetch con reintento",
		hint: "Vuelve a pedir si falla",
		fields: [{
			key: "url",
			label: "URL",
			kind: "text",
			initial: "https://ejemplo.com/datos.json"
		}, {
			key: "intentos",
			label: "INTENTOS",
			kind: "number",
			initial: "3"
		}]
	},
	{
		id: "visible",
		group: "AVANZADO",
		title: "Al entrar en pantalla",
		hint: "IntersectionObserver",
		fields: [
			{
				key: "selector",
				label: "SELECTOR",
				kind: "text",
				initial: ".tarjeta"
			},
			{
				key: "clase",
				label: "CLASE",
				kind: "text",
				initial: "visible"
			},
			{
				key: "umbral",
				label: "UMBRAL",
				kind: "number",
				initial: "0.4"
			}
		]
	},
	{
		id: "arrastre",
		group: "AVANZADO",
		title: "Arrastrar archivo",
		hint: "Suelta un archivo en la zona",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "#zona"
		}]
	},
	{
		id: "tema",
		group: "AVANZADO",
		title: "Tema claro u oscuro",
		hint: "Sistema y localStorage",
		fields: [{
			key: "clave",
			label: "CLAVE",
			kind: "text",
			initial: "tema"
		}]
	},
	{
		id: "validar",
		group: "AVANZADO",
		title: "Validar formulario",
		hint: "checkValidity antes de enviar",
		fields: [{
			key: "selector",
			label: "SELECTOR",
			kind: "text",
			initial: "form"
		}]
	},
	{
		id: "fecha",
		group: "AVANZADO",
		title: "Formatear fecha",
		hint: "Intl.DateTimeFormat",
		fields: [{
			key: "locale",
			label: "LOCALE",
			kind: "text",
			initial: "es-MX"
		}, {
			key: "estilo",
			label: "ESTILO",
			kind: "text",
			initial: "medium"
		}]
	},
	{
		id: "query",
		group: "AVANZADO",
		title: "Leer query string",
		hint: "URLSearchParams",
		fields: [{
			key: "clave",
			label: "CLAVE",
			kind: "text",
			initial: "q"
		}]
	},
	{
		id: "paralelo",
		group: "AVANZADO",
		title: "Peticiones en paralelo",
		hint: "Promise.all",
		fields: [{
			key: "urls",
			label: "URLS",
			kind: "text",
			initial: "https://ejemplo.com/a.json, https://ejemplo.com/b.json"
		}]
	},
	{
		id: "filtro",
		group: "AVANZADO",
		title: "Filtrar y ordenar",
		hint: "Lista de texto",
		fields: [{
			key: "lista",
			label: "LISTA",
			kind: "text",
			initial: "meow, ascii, css, paleta"
		}, {
			key: "q",
			label: "BUSCAR",
			kind: "text",
			initial: "a"
		}]
	},
	{
		id: "atajo",
		group: "AVANZADO",
		title: "Atajo Ctrl o Cmd",
		hint: "keydown con modificador",
		fields: [{
			key: "tecla",
			label: "TECLA",
			kind: "text",
			initial: "k"
		}, {
			key: "mensaje",
			label: "MENSAJE",
			kind: "text",
			initial: "Paleta de comandos"
		}]
	}
];
function jsLit(value) {
	return `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'").replaceAll("\n", "\\n").replaceAll("\r", "")}'`;
}
function num(value, fallback) {
	const n = Number(value);
	return Number.isFinite(n) ? String(n) : String(fallback);
}
function flag(value) {
	return value === "true" ? "true" : "false";
}
function listLit(raw) {
	const items = raw.split(/[\n,]/).map((item) => item.trim()).filter(Boolean);
	return `[${(items.length ? items : ["https://ejemplo.com/pista.mp3"]).map((item) => jsLit(item)).join(", ")}]`;
}
function renderSnippet(id, values) {
	const v = (key, fallback = "") => values[key] ?? fallback;
	switch (id) {
		case "audio": return `// Reproducir audio — edita las constantes
const url = ${jsLit(v("url"))};
const volumen = ${num(v("volumen"), .8)};

const audio = new Audio(url);
audio.volume = volumen;
void audio.play();
`;
		case "audio-clic": return `// Audio al hacer clic — edita las constantes
const selector = ${jsLit(v("selector", "#play"))};
const url = ${jsLit(v("url"))};
const volumen = ${num(v("volumen"), 1)};

const boton = document.querySelector(selector);
const audio = new Audio(url);
audio.volume = volumen;
boton?.addEventListener("click", () => {
  void audio.play();
});
`;
		case "musica": return `// Reproducir música — edita las constantes
const url = ${jsLit(v("url"))};
const volumen = ${num(v("volumen"), .6)};
const bucle = ${flag(v("bucle", "true"))};

const musica = new Audio(url);
musica.volume = volumen;
musica.loop = bucle;
void musica.play();
`;
		case "pistas": return `// Lista de pistas — edita las constantes
const pistas = ${listLit(v("pistas"))};
const volumen = ${num(v("volumen"), .7)};

let indice = 0;
const musica = new Audio(pistas[0]);
musica.volume = volumen;
musica.addEventListener("ended", () => {
  indice = (indice + 1) % pistas.length;
  musica.src = pistas[indice];
  void musica.play();
});
void musica.play();
`;
		case "imagen": return `// Añadir imagen — edita las constantes
const url = ${jsLit(v("url"))};
const alt = ${jsLit(v("alt", "Foto"))};
const ancho = ${num(v("ancho"), 320)};
const destino = ${jsLit(v("destino", "body"))};

const imagen = document.createElement("img");
imagen.src = url;
imagen.alt = alt;
imagen.width = ancho;
document.querySelector(destino)?.append(imagen);
`;
		case "video": return `// Añadir video — edita las constantes
const url = ${jsLit(v("url"))};
const ancho = ${num(v("ancho"), 480)};
const destino = ${jsLit(v("destino", "body"))};

const video = document.createElement("video");
video.src = url;
video.controls = true;
video.width = ancho;
document.querySelector(destino)?.append(video);
`;
		case "elemento": return `// Crear elemento — edita las constantes
const etiqueta = ${jsLit(v("etiqueta", "p"))};
const texto = ${jsLit(v("texto"))};
const destino = ${jsLit(v("destino", "body"))};

const nodo = document.createElement(etiqueta);
nodo.textContent = texto;
document.querySelector(destino)?.append(nodo);
`;
		case "clase": return `// Alternar clase — edita las constantes
const selector = ${jsLit(v("selector", ".tarjeta"))};
const clase = ${jsLit(v("clase", "activa"))};

document.querySelector(selector)?.classList.toggle(clase);
`;
		case "color": return `// Cambiar color de fondo — edita las constantes
const selector = ${jsLit(v("selector", "body"))};
const color = ${jsLit(v("color", "#3DFF8A"))};

const nodo = document.querySelector(selector);
if (nodo instanceof HTMLElement) nodo.style.backgroundColor = color;
`;
		case "scroll": return `// Scroll suave — edita las constantes
const selector = ${jsLit(v("selector", "#inicio"))};

document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
`;
		case "copiar": return `// Copiar texto — edita las constantes
const texto = ${jsLit(v("texto"))};

async function copiar() {
  await navigator.clipboard.writeText(texto);
}
void copiar();
`;
		case "descargar": return `// Descargar archivo — edita las constantes
const url = ${jsLit(v("url"))};
const nombre = ${jsLit(v("nombre", "archivo"))};

const enlace = document.createElement("a");
enlace.href = url;
enlace.download = nombre;
enlace.click();
`;
		case "guardar": return `// Guardar dato — edita las constantes
const clave = ${jsLit(v("clave", "meow"))};
const valor = ${jsLit(v("valor"))};

localStorage.setItem(clave, valor);
`;
		case "leer": return `// Leer dato — edita las constantes
const clave = ${jsLit(v("clave", "meow"))};

const valor = localStorage.getItem(clave);
console.log(valor);
`;
		case "json": return `// Pedir JSON — edita las constantes
const url = ${jsLit(v("url"))};

async function cargar() {
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  console.log(datos);
}
void cargar();
`;
		case "tecla": return `// Detectar tecla — edita las constantes
const tecla = ${jsLit(v("tecla", "Enter"))};
const mensaje = ${jsLit(v("mensaje"))};

window.addEventListener("keydown", (event) => {
  if (event.key === tecla) console.log(mensaje);
});
`;
		case "timer": return `// Temporizador — edita las constantes
const milisegundos = ${num(v("ms"), 1500)};
const mensaje = ${jsLit(v("mensaje", "Listo"))};

window.setTimeout(() => {
  console.log(mensaje);
}, milisegundos);
`;
		case "aviso": return `// Notificación — edita las constantes
const titulo = ${jsLit(v("titulo", "Meow"))};
const mensaje = ${jsLit(v("mensaje"))};

void Notification.requestPermission().then((permiso) => {
  if (permiso === "granted") new Notification(titulo, { body: mensaje });
});
`;
		case "debounce": return `// Debounce — edita las constantes
const selector = ${jsLit(v("selector", "#buscar"))};
const espera = ${num(v("ms"), 300)};

function debounce(fn, ms) {
  let id = 0;
  return (...args) => {
    window.clearTimeout(id);
    id = window.setTimeout(() => fn(...args), ms);
  };
}

const buscar = debounce((valor) => {
  console.log(valor);
}, espera);

document.querySelector(selector)?.addEventListener("input", (event) => {
  const nodo = event.target;
  if (nodo instanceof HTMLInputElement) buscar(nodo.value);
});
`;
		case "throttle": return `// Throttle — edita las constantes
const selector = ${jsLit(v("selector", "#lienzo"))};
const espera = ${num(v("ms"), 120)};

function throttle(fn, ms) {
  let ultimo = 0;
  return (...args) => {
    const ahora = Date.now();
    if (ahora - ultimo < ms) return;
    ultimo = ahora;
    fn(...args);
  };
}

const mover = throttle((x, y) => {
  console.log(x, y);
}, espera);

document.querySelector(selector)?.addEventListener("pointermove", (event) => {
  if (event instanceof PointerEvent) mover(event.clientX, event.clientY);
});
`;
		case "reintento": return `// Fetch con reintento — edita las constantes
const url = ${jsLit(v("url"))};
const intentos = ${num(v("intentos"), 3)};

async function pedir(queda = intentos) {
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error(String(respuesta.status));
    return await respuesta.json();
  } catch (error) {
    if (queda <= 1) throw error;
    await new Promise((listo) => window.setTimeout(listo, 400));
    return pedir(queda - 1);
  }
}

void pedir().then((datos) => console.log(datos));
`;
		case "visible": return `// Al entrar en pantalla — edita las constantes
const selector = ${jsLit(v("selector", ".tarjeta"))};
const clase = ${jsLit(v("clase", "visible"))};
const umbral = ${num(v("umbral"), .4)};

const observador = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) entrada.target.classList.add(clase);
  }
}, { threshold: umbral });

document.querySelectorAll(selector).forEach((nodo) => observador.observe(nodo));
`;
		case "arrastre": return `// Arrastrar archivo — edita las constantes
const selector = ${jsLit(v("selector", "#zona"))};

const zona = document.querySelector(selector);
zona?.addEventListener("dragover", (event) => event.preventDefault());
zona?.addEventListener("drop", (event) => {
  event.preventDefault();
  if (!(event instanceof DragEvent)) return;
  const archivo = event.dataTransfer?.files[0];
  if (archivo) console.log(archivo.name, archivo.size);
});
`;
		case "tema": return `// Tema claro u oscuro — edita las constantes
const clave = ${jsLit(v("clave", "tema"))};

const guardado = localStorage.getItem(clave);
const sistema = window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
document.documentElement.dataset.tema = guardado || sistema;

function alternarTema() {
  const actual = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
  document.documentElement.dataset.tema = actual;
  localStorage.setItem(clave, actual);
}
`;
		case "validar": return `// Validar formulario — edita las constantes
const selector = ${jsLit(v("selector", "form"))};

const formulario = document.querySelector(selector);
formulario?.addEventListener("submit", (event) => {
  if (!(formulario instanceof HTMLFormElement)) return;
  if (!formulario.checkValidity()) {
    event.preventDefault();
    formulario.reportValidity();
  }
});
`;
		case "fecha": {
			const estilo = [
				"full",
				"long",
				"medium",
				"short"
			].includes(v("estilo", "medium")) ? v("estilo", "medium") : "medium";
			return `// Formatear fecha — edita las constantes
const locale = ${jsLit(v("locale", "es-MX"))};
const estilo = ${jsLit(estilo)};

const texto = new Intl.DateTimeFormat(locale, {
  dateStyle: estilo,
  timeStyle: "short",
}).format(new Date());
console.log(texto);
`;
		}
		case "query": return `// Leer query string — edita las constantes
const clave = ${jsLit(v("clave", "q"))};

const params = new URLSearchParams(location.search);
const valor = params.get(clave);
console.log(valor);
`;
		case "paralelo": return `// Peticiones en paralelo — edita las constantes
const urls = ${listLit(v("urls"))};

async function cargar() {
  const datos = await Promise.all(urls.map(async (url) => {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error(url);
    return respuesta.json();
  }));
  console.log(datos);
}
void cargar();
`;
		case "filtro": return `// Filtrar y ordenar — edita las constantes
const lista = ${listLit(v("lista"))};
const buscar = ${jsLit(v("q", ""))}.toLowerCase();

const salida = lista
  .filter((item) => item.toLowerCase().includes(buscar))
  .sort((a, b) => a.localeCompare(b, "es"));
console.log(salida);
`;
		case "atajo": return `// Atajo Ctrl o Cmd — edita las constantes
const tecla = ${jsLit(v("tecla", "k"))};
const mensaje = ${jsLit(v("mensaje"))};

window.addEventListener("keydown", (event) => {
  const misma = event.key.toLowerCase() === tecla.toLowerCase();
  if (misma && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    console.log(mensaje);
  }
});
`;
		default: return "// Elige una función\n";
	}
}
var GROUPS = [
	"MEDIA",
	"PÁGINA",
	"DATOS",
	"EVENTOS",
	"AVANZADO"
];
function initialValues() {
	const bag = {};
	for (const snippet of JS_SNIPPETS) bag[snippet.id] = Object.fromEntries(snippet.fields.map((field) => [field.key, field.initial]));
	return bag;
}
function JsPanel() {
	const lab = useLab();
	const [id, setId] = (0, import_react.useState)(JS_SNIPPETS[0].id);
	const [group, setGroup] = (0, import_react.useState)("TODO");
	const [values, setValues] = (0, import_react.useState)(initialValues);
	const snippet = JS_SNIPPETS.find((item) => item.id === id) ?? JS_SNIPPETS[0];
	const code = (0, import_react.useMemo)(() => renderSnippet(snippet.id, values[snippet.id] ?? {}), [snippet.id, values]);
	const visible = JS_SNIPPETS.filter((item) => group === "TODO" || item.group === group);
	function setField(key, value) {
		setValues((current) => ({
			...current,
			[snippet.id]: {
				...current[snippet.id],
				[key]: value.slice(0, 240)
			}
		}));
	}
	function choose(next) {
		setId(next.id);
		lab.note(next.title.toUpperCase());
	}
	(0, import_react.useEffect)(() => {
		function typing(target) {
			return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
		}
		function onKey(event) {
			if (lab.state.lab !== "js" || typing(event.target)) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key === "c" || event.key === "C") {
				event.preventDefault();
				lab.copy("js-code", code, "JS COPIADO");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lab, code]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "JS.SH // CATÁLOGO",
			hint: "Las constantes de arriba son lo que cambias",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					pressed: group === "TODO",
					onClick: () => setGroup("TODO"),
					children: "TODO"
				}), GROUPS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					pressed: group === item,
					onClick: () => setGroup(item),
					children: item
				}, item))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: visible.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					pressed: item.id === snippet.id,
					onClick: () => choose(item),
					children: item.title.toUpperCase()
				}, item.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: snippet.title.toUpperCase(),
				hint: snippet.hint,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3",
					children: snippet.fields.map((field) => field.kind === "bool" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-dim",
							children: field.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: (values[snippet.id]?.[field.key] ?? "false") === "true",
								onClick: () => setField(field.key, "true"),
								children: "SÍ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: (values[snippet.id]?.[field.key] ?? "false") !== "true",
								onClick: () => setField(field.key, "false"),
								children: "NO"
							})]
						})]
					}, field.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: field.label,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: values[snippet.id]?.[field.key] ?? "",
							type: field.kind === "number" ? "number" : "text",
							step: field.kind === "number" ? "0.1" : void 0,
							onChange: (event) => setField(field.key, event.target.value),
							className: fieldClass
						})
					}, field.key))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "CÓDIGO // LISTO PARA PEGAR",
				hint: "Copia y cambia las constantes si quieres",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: lab.state.copiedId === "js-code",
							onClick: () => lab.copy("js-code", code, "JS COPIADO"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: () => {
								downloadText(`meow-${snippet.id}.js`, code, "text/javascript;charset=utf-8");
								lab.note("JS DESCARGADO");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), ".JS"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copiar función"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-3 max-h-96 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright",
						children: code
					})
				]
			})]
		})]
	});
}
function Ratio({ bg, fg, label }) {
	const ratio = contrastRatio(bg, fg);
	const mark = grade(ratio);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-center justify-between gap-2 text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-dim",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `font-bold ${mark === "NO" ? "text-dim" : mark === "AA G" ? "text-fg" : "text-bright"}`,
			children: [
				ratio.toFixed(1),
				" ",
				mark
			]
		})]
	});
}
function HexField({ index, hex }) {
	const { setSwatchHex } = useLab();
	const [draft, setDraft] = (0, import_react.useState)(hex);
	(0, import_react.useEffect)(() => setDraft(hex), [hex]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		"aria-label": `Editar hex de la muestra ${index + 1}`,
		spellCheck: false,
		value: draft,
		onChange: (event) => {
			const next = event.target.value.toUpperCase();
			setDraft(next);
			setSwatchHex(index, next);
		},
		onBlur: () => setDraft(hex),
		className: fieldClass + " font-bold tracking-wide"
	});
}
function PalettePanel() {
	const lab = useLab();
	const { state, copy } = lab;
	const hexes = state.swatches.map((sw) => sw.hex);
	const css = paletteCss(hexes, state.prefix);
	const designs = designCss(hexes, state.prefix);
	const glow = state.harmony === "neon";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "PALETA.SH // CINCO MUESTRAS",
				hint: "Clic en un valor para copiarlo",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: lab.randomize,
								title: "Aleatorizar (Espacio)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
									className: "size-4",
									"aria-hidden": true
								}), "ALEATORIZAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: lab.undo,
								title: "Deshacer (Z)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, {
									className: "size-4",
									"aria-hidden": true
								}), "DESHACER"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: () => lab.setLockAll(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "size-4",
									"aria-hidden": true
								}), "BLOQUEAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: () => lab.setLockAll(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
									className: "size-4",
									"aria-hidden": true
								}), "SOLTAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: lab.resetPalette,
								children: "BASE"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: HARMONIES.map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: state.harmony === mode.id,
							onClick: () => lab.setHarmony(mode.id),
							children: mode.label
						}, mode.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESPACIO" }),
							" aleatorizar",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1-5" }),
							" bloqueo",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ENTER" }),
							" hex",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "U" }),
							" rgb",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "S" }),
							" hsl",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
							" variables",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "Z" }),
							" deshacer",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "M" }),
							" armonía"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-5",
				children: state.swatches.map((sw, index) => {
					const ink = bestText(sw.hex);
					const active = state.active === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex min-w-0 flex-col border bg-card " + (active ? "border-border-active" : "border-border"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								lab.setActive(index);
								copy(`swatch-${index}`, sw.hex, `COPIADO ${sw.hex}`);
							},
							className: "flex h-24 items-end justify-between px-3 py-2 text-left sm:h-40",
							style: {
								background: sw.hex,
								color: ink
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-bold",
								children: ["0", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: sw.locked ? "LOCK" : "HEX"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col gap-2 p-2",
							children: [
								[
									["hex", sw.hex],
									["rgb", formatRgb(sw.hex)],
									["hsl", formatHsl(sw.hex)]
								].map(([fmt, value]) => {
									const id = `${fmt}-${index}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											lab.setActive(index);
											copy(id, value, `COPIADO ${value}`);
										},
										className: "w-full border border-transparent px-1 py-1 text-left hover:border-border " + (state.copiedId === id ? "meow-flash" : ""),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold text-dim",
											children: fmt.toUpperCase()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold break-all text-bright",
											children: value
										})]
									}, fmt);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 border-t border-border pt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ratio, {
											bg: sw.hex,
											fg: "#000000",
											label: "TEXTO NEGRO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ratio, {
											bg: sw.hex,
											fg: "#FFFFFF",
											label: "TEXTO BLANCO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-dim",
											children: [
												"IDEAL",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-bright",
													children: ink === "#000000" ? "NEGRO" : "BLANCO"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-auto flex items-center gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
										pressed: sw.locked,
										onClick: () => lab.toggleLock(index),
										title: `Bloquear muestra ${index + 1}`,
										children: [sw.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "size-4" }), sw.locked ? "FIJO" : "LIBRE"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexField, {
									index,
									hex: sw.hex
								})
							]
						})]
					}, index);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "DISEÑO // DEGRADADO, NEÓN Y MOSAICO",
				hint: "Se arma con las cinco muestras",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-16 border border-border",
						style: { background: `linear-gradient(90deg, ${hexes.join(", ")})` },
						role: "img",
						"aria-label": "Degradado de la paleta"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-5",
						children: hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-16 items-end border border-border p-1 text-xs font-bold sm:h-20",
							style: {
								background: glow ? "#050505" : hex,
								color: glow ? hex : bestText(hex),
								boxShadow: glow ? `inset 0 0 18px ${hex}` : void 0
							},
							children: ["0", index + 1]
						}, hex + index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: state.copiedId === "css-gradient",
								onClick: () => copy("css-gradient", designs.gradient, "DEGRADADO COPIADO"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "DEGRADADO"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: state.copiedId === "css-mosaic",
								onClick: () => copy("css-mosaic", designs.mosaic, "MOSAICO COPIADO"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "MOSAICO"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: state.copiedId === "css-neon",
								onClick: () => copy("css-neon", designs.neon, "NEÓN COPIADO"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "NEÓN"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "CONTRASTE // FONDO × TEXTO",
				hint: "AA 4.5 · AAA 7 · AA G 3 texto grande",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-max border-collapse text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-dim",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 font-bold",
									children: "FONDO"
								}),
								TEXT_SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 font-bold",
									children: sample.label
								}, sample.id)),
								hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
									className: "px-2 py-2 font-bold",
									children: ["0", index + 1]
								}, hex + index))
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: hexes.map((bg, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
								className: "px-2 py-2 text-left font-bold text-bright",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mr-2 inline-block size-3 border border-border align-middle",
										style: { background: bg }
									}),
									"0",
									row + 1
								]
							}), [...TEXT_SAMPLES.map((sample) => sample.hex), ...hexes].map((fg, col) => {
								const ratio = contrastRatio(bg, fg);
								const mark = grade(ratio);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-1 py-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => copy(`ratio-${row}-${col}`, `${bg} sobre ${fg} · ${ratio.toFixed(2)}:1 ${mark}`, `COPIADO ${ratio.toFixed(1)} ${mark}`),
										className: "flex w-full min-w-16 flex-col items-start px-1 py-1 hover:bg-card-hover",
										style: {
											background: bg,
											color: fg
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: mark
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ratio.toFixed(1) })]
									})
								}, `${row}-${col}`);
							})]
						}, bg + row)) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "EXPORTAR // VARIABLES CSS",
				hint: "Listas para :root",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:w-48",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "PREFIJO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: state.prefix,
								spellCheck: false,
								onChange: (event) => lab.setPrefix(event.target.value),
								className: fieldClass
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "css-vars",
							onClick: lab.copyCssVars,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR CSS"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: lab.downloadPalette,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "DESCARGAR .CSS"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-3 min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright",
					children: css
				})]
			})
		]
	});
}
var TABLE_STYLES = [
	{
		id: "terminal",
		label: "TERMINAL"
	},
	{
		id: "rayas",
		label: "RAYAS"
	},
	{
		id: "minima",
		label: "MÍNIMA"
	},
	{
		id: "bloque",
		label: "BLOQUE"
	}
];
var DEFAULT_TABLE = {
	style: "terminal",
	header: 0,
	body: 2,
	alt: 4,
	border: 1,
	ink: "auto",
	striped: true,
	compact: false,
	headers: [
		"NOMBRE",
		"VALOR",
		"NOTA"
	],
	rows: [
		[
			"audio",
			"url",
			"mp3 o wav"
		],
		[
			"imagen",
			"src",
			"alt y ancho"
		],
		[
			"color",
			"#3DFF8A",
			"de la paleta"
		]
	]
};
function escHtml(value) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
function slot(hexes, index) {
	return parseHex(hexes[index] ?? "") ?? "#14110E";
}
function buildTable(design, hexes) {
	const headerBg = slot(hexes, design.header);
	const bodyBg = slot(hexes, design.body);
	const altBg = slot(hexes, design.alt);
	const border = slot(hexes, design.border);
	const ink = design.ink === "negro" ? "#000000" : design.ink === "blanco" ? "#FFFFFF" : bestText(bodyBg);
	const headerInk = bestText(headerBg);
	const pad = design.compact ? "6px 8px" : "10px 12px";
	const striped = design.striped ? `.meow-table tbody tr:nth-child(even) td { background: ${altBg}; color: ${bestText(altBg)}; }` : "";
	let css = "";
	if (design.style === "bloque") css = `.meow-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 6px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  color: ${ink};
}
.meow-table th, .meow-table td {
  padding: ${pad};
  text-align: left;
  background: ${bodyBg};
  border: 2px solid ${border};
}
.meow-table th {
  background: ${headerBg};
  color: ${headerInk};
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
${striped}`;
	else if (design.style === "minima") css = `.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  background: ${bodyBg};
  color: ${ink};
}
.meow-table th, .meow-table td {
  padding: ${pad};
  text-align: left;
  border-bottom: 1px solid ${border};
}
.meow-table th {
  color: ${headerBg};
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
${striped}`;
	else if (design.style === "rayas") css = `.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  color: ${ink};
}
.meow-table th, .meow-table td {
  padding: ${pad};
  text-align: left;
}
.meow-table th {
  background: ${headerBg};
  color: ${headerInk};
  letter-spacing: 0.06em;
}
.meow-table td { background: ${bodyBg}; }
.meow-table tbody tr:nth-child(even) td { background: ${altBg}; color: ${bestText(altBg)}; }`;
	else css = `.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  background: ${bodyBg};
  color: ${ink};
}
.meow-table th, .meow-table td {
  padding: ${pad};
  text-align: left;
  border: 1px solid ${border};
}
.meow-table th {
  background: ${headerBg};
  color: ${headerInk};
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
${striped}`;
	return {
		html: `<table class="meow-table">
  <thead>
  <tr>
${design.headers.map((cell) => `    <th>${escHtml(cell)}</th>`).join("\n")}
  </tr>
  </thead>
  <tbody>
${design.rows.map((row) => {
			return `  <tr>\n${design.headers.map((_, index) => `    <td>${escHtml(row[index] ?? "")}</td>`).join("\n")}\n  </tr>`;
		}).join("\n")}
  </tbody>
</table>`,
		css: `/* Meow Generador App · tabla ${design.style} */\n${css}\n`
	};
}
function Stage({ html, css }) {
	const host = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
		root.innerHTML = `<style>:host{display:block;overflow:auto}${css}</style>${html}`;
	}, [html, css]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: "min-h-40"
	});
}
function SlotRow({ label, value, hexes, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold text-dim",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `${label} ${index + 1}`,
				"aria-pressed": value === index,
				onClick: () => onPick(index),
				className: "size-11 border " + (value === index ? "border-border-active" : "border-border"),
				style: { background: hex }
			}, `${label}-${index}`))
		})]
	});
}
function TablePanel() {
	const lab = useLab();
	const [design, setDesign] = (0, import_react.useState)(DEFAULT_TABLE);
	const hexes = lab.state.swatches.map((sw) => sw.hex);
	const piece = (0, import_react.useMemo)(() => buildTable(design, hexes), [design, hexes]);
	function patch(partial) {
		setDesign((current) => ({
			...current,
			...partial
		}));
	}
	function setHeader(index, value) {
		patch({ headers: design.headers.map((cell, i) => i === index ? value.slice(0, 32) : cell) });
	}
	function setCell(row, index, value) {
		patch({ rows: design.rows.map((cells, r) => r === row ? cells.map((cell, c) => c === index ? value.slice(0, 48) : cell) : cells) });
	}
	function addCol() {
		if (design.headers.length >= 6) return;
		patch({
			headers: [...design.headers, `COL ${design.headers.length + 1}`],
			rows: design.rows.map((row) => [...row, ""])
		});
	}
	function dropCol() {
		if (design.headers.length <= 1) return;
		patch({
			headers: design.headers.slice(0, -1),
			rows: design.rows.map((row) => row.slice(0, -1))
		});
	}
	function addRow() {
		if (design.rows.length >= 10) return;
		patch({ rows: [...design.rows, design.headers.map(() => "")] });
	}
	function dropRow() {
		if (design.rows.length <= 1) return;
		patch({ rows: design.rows.slice(0, -1) });
	}
	const both = `${piece.html}\n\n<style>\n${piece.css}</style>\n`;
	(0, import_react.useEffect)(() => {
		function typing(target) {
			return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
		}
		function onKey(event) {
			if (lab.state.lab !== "tabla" || typing(event.target)) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key === "c" || event.key === "C") {
				event.preventDefault();
				lab.copy("tabla-both", both, "TABLA COPIADA");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lab, both]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "VISTA // TABLA",
				hint: "El HTML sale de este diseño",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto border border-border bg-bg p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
						html: piece.html,
						css: piece.css
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-w-0 gap-3 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "DATOS",
					hint: "Edita celdas",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: addCol,
								children: "+ COLUMNA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: dropCol,
								children: "- COLUMNA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: addRow,
								children: "+ FILA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: dropRow,
								children: "- FILA"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 min-w-0 overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							style: { gridTemplateColumns: `repeat(${design.headers.length}, minmax(7rem, 1fr))` },
							children: [design.headers.map((header, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: header,
								"aria-label": `Encabezado ${index + 1}`,
								onChange: (event) => setHeader(index, event.target.value),
								className: fieldClass + " font-bold"
							}, `h-${index}`)), design.rows.map((row, r) => design.headers.map((_, c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row[c] ?? "",
								"aria-label": `Fila ${r + 1} columna ${c + 1}`,
								onChange: (event) => setCell(r, c, event.target.value),
								className: fieldClass
							}, `${r}-${c}`)))]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "ESTILO",
					hint: "Colores de la paleta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: TABLE_STYLES.map((style) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.style === style.id,
								onClick: () => patch({
									style: style.id,
									striped: style.id !== "rayas" ? design.striped : true
								}),
								children: style.label
							}, style.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
									label: "CABECERA",
									value: design.header,
									hexes,
									onPick: (header) => patch({ header })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
									label: "CUERPO",
									value: design.body,
									hexes,
									onPick: (body) => patch({ body })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
									label: "RAYA",
									value: design.alt,
									hexes,
									onPick: (alt) => patch({ alt })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
									label: "BORDE",
									value: design.border,
									hexes,
									onPick: (border) => patch({ border })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									pressed: design.striped,
									onClick: () => patch({ striped: !design.striped }),
									children: "RAYAS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									pressed: design.compact,
									onClick: () => patch({ compact: !design.compact }),
									children: "COMPACTA"
								}),
								[
									["auto", "TEXTO AUTO"],
									["negro", "NEGRO"],
									["blanco", "BLANCO"]
								].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									pressed: design.ink === id,
									onClick: () => patch({ ink: id }),
									children: label
								}, id))
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "CÓDIGO // HTML + CSS",
				hint: "Copia la tabla entera",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: lab.state.copiedId === "tabla-html",
								onClick: () => lab.copy("tabla-html", piece.html, "HTML COPIADO"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "HTML"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: lab.state.copiedId === "tabla-css",
								onClick: () => lab.copy("tabla-css", piece.css, "CSS COPIADO"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "CSS"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								flash: lab.state.copiedId === "tabla-both",
								onClick: () => lab.copy("tabla-both", both, "TABLA COPIADA"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": true
								}), "AMBOS"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: () => {
									downloadText("meow-tabla.html", `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><style>\n${piece.css}</style></head><body>\n${piece.html}\n</body></html>\n`, "text/html;charset=utf-8");
									lab.note("TABLA DESCARGADA");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": true
								}), "HTML"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copiar HTML y CSS"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "HTML",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-bright",
							children: piece.html
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "CSS",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-fg",
							children: piece.css
						})
					})
				]
			})
		]
	});
}
function stripSvg(svg) {
	return svg.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "").replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "").replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "");
}
function embedSvg(dataUrl, width, height) {
	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image href="${dataUrl}" width="${width}" height="${height}" />
</svg>
`;
}
function channel(n) {
	return Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
}
function pixelSvg(width, height, data) {
	const rects = [];
	for (let y = 0; y < height; y++) {
		let x = 0;
		while (x < width) {
			const i = (y * width + x) * 4;
			const alpha = data[i + 3];
			if (alpha < 12) {
				x += 1;
				continue;
			}
			const r = data[i];
			const g = data[i + 1];
			const b = data[i + 2];
			let end = x + 1;
			while (end < width) {
				const j = (y * width + end) * 4;
				if (data[j] !== r || data[j + 1] !== g || data[j + 2] !== b || Math.abs(data[j + 3] - alpha) > 10) break;
				end += 1;
			}
			const opacity = alpha > 250 ? "" : ` opacity="${(alpha / 255).toFixed(2)}"`;
			rects.push(`<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="#${channel(r)}${channel(g)}${channel(b)}"${opacity}/>`);
			x = end;
		}
	}
	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">
  ${rects.join("\n  ")}
</svg>
`;
}
function svgSize(svg, fallback = 512) {
	const view = svg.match(/viewBox\s*=\s*["']\s*([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s*["']/i);
	const widthAttr = svg.match(/\bwidth\s*=\s*["']([\d.]+)/i);
	const heightAttr = svg.match(/\bheight\s*=\s*["']([\d.]+)/i);
	let width = widthAttr ? Number(widthAttr[1]) : 0;
	let height = heightAttr ? Number(heightAttr[1]) : 0;
	if ((!width || !height) && view) {
		width = width || Number(view[3]);
		height = height || Number(view[4]);
	}
	if (!width || !height || !Number.isFinite(width) || !Number.isFinite(height)) return {
		width: fallback,
		height: fallback
	};
	const scale = Math.min(1, 1400 / Math.max(width, height));
	return {
		width: Math.max(1, Math.round(width * scale)),
		height: Math.max(1, Math.round(height * scale))
	};
}
function readFile(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("lectura"));
		if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) reader.readAsText(file);
		else reader.readAsDataURL(file);
	});
}
function loadImage(src) {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => resolve(image);
		image.onerror = () => reject(/* @__PURE__ */ new Error("imagen"));
		image.src = src;
	});
}
function kindOf(file) {
	const name = file.name.toLowerCase();
	if (file.type === "image/svg+xml" || name.endsWith(".svg")) return "svg";
	if (file.type === "image/png" || file.type === "image/jpeg" || name.endsWith(".png") || name.endsWith(".jpg") || name.endsWith(".jpeg")) return "raster";
	return null;
}
async function rasterize(svg, type, quality) {
	const clean = stripSvg(svg);
	const size = svgSize(clean);
	const blob = new Blob([clean], { type: "image/svg+xml" });
	const url = URL.createObjectURL(blob);
	try {
		const image = await loadImage(url);
		const canvas = document.createElement("canvas");
		canvas.width = size.width;
		canvas.height = size.height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("canvas");
		if (type === "jpeg") {
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, 0, canvas.width, canvas.height);
		}
		ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
		const out = await new Promise((resolve) => canvas.toBlob(resolve, type === "jpeg" ? "image/jpeg" : "image/png", quality));
		if (!out) throw new Error("blob");
		return out;
	} finally {
		URL.revokeObjectURL(url);
	}
}
function VectorPanel() {
	const lab = useLab();
	const [mode, setMode] = (0, import_react.useState)("incrustar");
	const [detail, setDetail] = (0, import_react.useState)(48);
	const [quality, setQuality] = (0, import_react.useState)(.92);
	const [name, setName] = (0, import_react.useState)("");
	const [svg, setSvg] = (0, import_react.useState)("");
	const [preview, setPreview] = (0, import_react.useState)("");
	const [pngUrl, setPngUrl] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("Suelta un PNG, JPG o SVG");
	const imageRef = (0, import_react.useRef)(null);
	const dataRef = (0, import_react.useRef)("");
	const pngRef = (0, import_react.useRef)(null);
	const inputRef = (0, import_react.useRef)(null);
	const previewRef = (0, import_react.useRef)("");
	const pngUrlRef = (0, import_react.useRef)("");
	const jobRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		return () => {
			if (previewRef.current) URL.revokeObjectURL(previewRef.current);
			if (pngUrlRef.current) URL.revokeObjectURL(pngUrlRef.current);
		};
	}, []);
	function swapPreview(next) {
		if (previewRef.current) URL.revokeObjectURL(previewRef.current);
		previewRef.current = next;
		setPreview(next);
	}
	function swapPng(blob) {
		if (pngUrlRef.current) URL.revokeObjectURL(pngUrlRef.current);
		const next = URL.createObjectURL(blob);
		pngUrlRef.current = next;
		pngRef.current = blob;
		setPngUrl(next);
	}
	async function paintRaster() {
		const image = imageRef.current;
		const dataUrl = dataRef.current;
		if (!image || !dataUrl) return;
		const job = ++jobRef.current;
		const next = mode === "incrustar" ? embedSvg(dataUrl, image.naturalWidth, image.naturalHeight) : await pixelFrom(image, detail);
		if (job !== jobRef.current) return;
		setSvg(next);
		const png = await rasterize(next, "png", 1);
		if (job !== jobRef.current) return;
		swapPng(png);
		swapPreview(URL.createObjectURL(new Blob([next], { type: "image/svg+xml" })));
	}
	async function load(file) {
		const kind = kindOf(file);
		if (!kind) {
			setNote("SOLO PNG, JPG O SVG");
			lab.note("FORMATO NO VÁLIDO");
			return;
		}
		if (file.size > 8e6) {
			setNote("MÁXIMO 8 MB");
			lab.note("ARCHIVO GRANDE");
			return;
		}
		setName(file.name.replace(/\.[^.]+$/, ""));
		const raw = await readFile(file);
		if (kind === "svg") {
			const clean = stripSvg(raw);
			imageRef.current = null;
			dataRef.current = "";
			jobRef.current += 1;
			setSvg(clean);
			swapPreview(URL.createObjectURL(new Blob([clean], { type: "image/svg+xml" })));
			swapPng(await rasterize(clean, "png", 1));
			setNote("SVG LISTO · PNG Y JPG SALEN DE ESTE DIBUJO");
			lab.note("SVG CARGADO");
			return;
		}
		const image = await loadImage(raw);
		imageRef.current = image;
		dataRef.current = raw;
		await paintRaster();
		setNote(mode === "incrustar" ? "PNG/JPG ENVUELTO EN SVG" : "TRAZO POR RECTÁNGULOS");
		lab.note("CONVERTIDO A SVG");
	}
	(0, import_react.useEffect)(() => {
		if (!imageRef.current) return;
		paintRaster().catch(() => lab.note("NO SE PUDO TRAZAR"));
	}, [mode, detail]);
	(0, import_react.useEffect)(() => {
		function typing(target) {
			return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
		}
		function onKey(event) {
			if (lab.state.lab !== "svg" || typing(event.target)) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if ((event.key === "c" || event.key === "C") && svg) {
				event.preventDefault();
				lab.copy("svg-code", svg, "SVG COPIADO");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lab, svg]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "SVG.SH // PNG JPG Y SVG",
			hint: note,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onDragOver: (event) => event.preventDefault(),
					onDrop: (event) => {
						event.preventDefault();
						const file = event.dataTransfer.files[0];
						if (file) load(file).catch(() => lab.note("NO SE PUDO LEER"));
					},
					className: "flex flex-col items-start gap-3 border border-dashed border-border bg-bg p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-bright",
							children: "Suelta aquí un PNG, JPG o SVG"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							onClick: () => inputRef.current?.click(),
							children: "ELEGIR ARCHIVO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "file",
							accept: "image/png,image/jpeg,image/svg+xml,.svg",
							className: "sr-only",
							onChange: (event) => {
								const file = event.target.files?.[0];
								if (file) load(file).catch(() => lab.note("NO SE PUDO LEER"));
								event.target.value = "";
							}
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: mode === "incrustar",
						onClick: () => setMode("incrustar"),
						children: "INCRUSTAR"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: mode === "pixel",
						onClick: () => setMode("pixel"),
						children: "TRAZO PIXEL"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold text-dim",
						children: [
							"DETALLE DEL TRAZO ",
							detail,
							"px"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 16,
						max: 72,
						value: detail,
						onChange: (event) => setDetail(Number(event.target.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copiar SVG"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "VISTA // ENTRADA Y SALIDA",
			hint: name || "sin archivo",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "min-w-0 border border-border bg-bg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
							className: "mb-2 text-xs font-bold text-dim",
							children: "SVG"
						}), preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: preview,
							alt: "SVG convertido",
							className: "max-h-72 max-w-full"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-dim",
							children: "Todavía no hay dibujo."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "min-w-0 border border-border bg-bg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
							className: "mb-2 text-xs font-bold text-dim",
							children: "PNG"
						}), pngUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: pngUrl,
							alt: "PNG convertido",
							className: "max-h-72 max-w-full"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-dim",
							children: "El PNG aparece al convertir."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: lab.state.copiedId === "svg-code",
							disabled: !svg,
							onClick: () => lab.copy("svg-code", svg, "SVG COPIADO"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR SVG"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							disabled: !svg,
							onClick: () => {
								downloadBlob(`${name || "meow"}.svg`, new Blob([svg], { type: "image/svg+xml" }));
								lab.note("SVG DESCARGADO");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "SVG"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							disabled: !svg,
							onClick: () => {
								if (!pngRef.current) return;
								downloadBlob(`${name || "meow"}.png`, pngRef.current);
								lab.note("PNG DESCARGADO");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "PNG"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							disabled: !svg,
							onClick: () => {
								rasterize(svg, "jpeg", quality).then((blob) => {
									downloadBlob(`${name || "meow"}.jpg`, blob);
									lab.note("JPG DESCARGADO");
								});
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "JPG"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block max-w-xs space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold text-dim",
						children: ["CALIDAD JPG ", Math.round(quality * 100)]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 60,
						max: 100,
						value: Math.round(quality * 100),
						onChange: (event) => setQuality(Number(event.target.value) / 100)
					})]
				})
			]
		})]
	});
}
async function pixelFrom(image, maxSide) {
	const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
	const width = Math.max(1, Math.round(image.naturalWidth * scale));
	const height = Math.max(1, Math.round(image.naturalHeight * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	if (!ctx) return embedSvg(image.src, image.naturalWidth, image.naturalHeight);
	ctx.drawImage(image, 0, 0, width, height);
	const data = ctx.getImageData(0, 0, width, height).data;
	return pixelSvg(width, height, data);
}
var LABS = [
	{
		id: "paleta",
		label: "PALETA",
		key: "1"
	},
	{
		id: "ascii",
		label: "ASCII",
		key: "2"
	},
	{
		id: "css",
		label: "CSS",
		key: "3"
	},
	{
		id: "svg",
		label: "SVG",
		key: "4"
	},
	{
		id: "tabla",
		label: "TABLA",
		key: "5"
	},
	{
		id: "js",
		label: "JS",
		key: "6"
	},
	{
		id: "git",
		label: "GIT",
		key: "7"
	}
];
var THEMES = [
	{
		id: "green",
		label: "FÓSFORO",
		dot: "#00ff66"
	},
	{
		id: "amber",
		label: "ÁMBAR",
		dot: "#ffb000"
	},
	{
		id: "cyan",
		label: "CIAN",
		dot: "#00f0ff"
	},
	{
		id: "dracula",
		label: "DRÁCULA",
		dot: "#bd93f9"
	},
	{
		id: "mono",
		label: "MONO",
		dot: "#eeeeee"
	},
	{
		id: "cappuccino",
		label: "CAFÉ",
		dot: "#e69a58"
	}
];
function Clock() {
	const [now, setNow] = (0, import_react.useState)("--:--:--");
	(0, import_react.useEffect)(() => {
		const tick = () => setNow((/* @__PURE__ */ new Date()).toLocaleTimeString("es-MX", {
			hour12: false,
			timeZone: "America/Mexico_City"
		}));
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-bright",
		children: [now, " CDMX"]
	});
}
function Shell() {
	const lab = useLab();
	const { state } = lab;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scanlines",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "vignette",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-3 py-4 sm:px-4 sm:py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col border border-border bg-bg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex flex-wrap items-center gap-3 border-b border-border bg-status px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									"aria-hidden": true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-dim" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-fg" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-accent" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "min-w-0 text-xs font-bold text-bright sm:text-sm",
									children: ["meow@generador — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-accent",
										children: "MEOW GENERADOR APP"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "ml-auto hidden text-xs text-dim lg:block",
									children: "TUI_ENGINE · paleta / ascii / css / svg / tabla / js / git"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1 border-b border-border bg-status px-2 py-1",
							role: "radiogroup",
							"aria-label": "Tema de color",
							children: THEMES.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "radio",
								"aria-checked": state.theme === theme.id,
								onClick: () => lab.setTheme(theme.id),
								className: "inline-flex min-h-11 items-center gap-2 px-2 text-xs font-bold " + (state.theme === theme.id ? "text-bright" : "text-dim"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2.5 rounded-full",
									style: { background: theme.dot },
									"aria-hidden": true
								}), theme.label]
							}, theme.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border px-3 py-4 sm:px-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-accent",
											children: "root@meow-lab:~$ ./generador"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "mt-1 text-xl font-bold tracking-wide text-bright sm:text-2xl",
											children: "MEOW GENERADOR APP"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 max-w-xl text-sm text-fg",
											children: "Paleta, ASCII, CSS, SVG, tablas y JS. También un kit de GitHub para compilar APK, Linux, Windows y macOS."
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "hidden text-xs leading-none text-fg md:block",
									"aria-hidden": true,
									children: `  /\\_/\\
 ( o.o )
  > ^ <`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "mt-4 flex flex-wrap gap-2",
								"aria-label": "Laboratorios",
								children: [LABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									pressed: state.lab === item.id,
									onClick: () => lab.setLab(item.id),
									children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-dim",
										children: ["ALT+", item.key]
									})]
								}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									onClick: () => lab.toggleHelp(true),
									children: ["ATAJOS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-dim",
										children: "?"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
							className: "min-w-0 flex-1 bg-card p-3 sm:p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sr-only",
									"aria-live": "polite",
									children: state.notice
								}),
								state.lab === "paleta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PalettePanel, {}) : null,
								state.lab === "ascii" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AsciiPanel, {}) : null,
								state.lab === "css" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssPanel, {}) : null,
								state.lab === "svg" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VectorPanel, {}) : null,
								state.lab === "tabla" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePanel, {}) : null,
								state.lab === "js" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsPanel, {}) : null,
								state.lab === "git" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitPanel, {}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-status px-3 py-2 text-xs text-dim",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-fg",
								children: ["STATUS 200 · ", state.notice]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-accent",
									children: "MEOW v1.0"
								})]
							})]
						})
					]
				})
			}),
			state.help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-3 sm:items-center",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "help-title",
				onClick: () => lab.toggleHelp(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-full w-full max-w-lg overflow-auto border border-border-active bg-card p-4",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "help-title",
							className: "text-sm font-bold text-bright",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "> "
							}), "ATAJOS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-sm text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ALT" }),
									" + ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1" }),
									" … ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "7" }),
									" cambiar laboratorio"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESPACIO" }),
									" / ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "R" }),
									" aleatorizar lo que no esté bloqueado"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1-5" }),
									" bloqueo · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "←" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "→" }),
									" muestra activa"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ENTER" }),
									" hex · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "U" }),
									" rgb · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "S" }),
									" hsl · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" variables"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "Z" }),
									" deshacer · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "M" }),
									" siguiente armonía"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"ASCII: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" plano · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "A" }),
									" ANSI · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "D" }),
									" txt"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"CSS, tabla y JS: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" copia el código. SVG: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" copia el dibujo. GIT: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" copia el archivo."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESC" }), " cierra esto"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: () => lab.toggleHelp(false),
								children: "CERRAR"
							})
						})
					]
				})
			}) : null
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {}) });
}
//#endregion
export { Home as component };
