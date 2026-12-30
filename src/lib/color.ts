export type Swatch = { hex: string; locked: boolean };

export type Harmony =
  | "aleatoria"
  | "analoga"
  | "complementaria"
  | "triadica"
  | "monocroma"
  | "dividida"
  | "degradado"
  | "neon"
  | "mosaico"
  | "pastel"
  | "tierra";

export const HARMONIES: { id: Harmony; label: string }[] = [
  { id: "aleatoria", label: "ALEATORIA" },
  { id: "analoga", label: "ANÁLOGA" },
  { id: "complementaria", label: "COMPLEMENTO" },
  { id: "triadica", label: "TRÍADA" },
  { id: "monocroma", label: "MONO" },
  { id: "dividida", label: "DIVIDIDA" },
  { id: "degradado", label: "DEGRADADO" },
  { id: "neon", label: "NEÓN" },
  { id: "mosaico", label: "MOSAICO" },
  { id: "pastel", label: "PASTEL" },
  { id: "tierra", label: "TIERRA" },
];

export const INITIAL_SWATCHES: Swatch[] = [
  { hex: "#14110E", locked: false },
  { hex: "#E8873A", locked: false },
  { hex: "#F4E7C8", locked: false },
  { hex: "#3DFF8A", locked: false },
  { hex: "#147A62", locked: false },
];

const BLACK = "#000000";
const WHITE = "#FFFFFF";

export function parseHex(input: string): string | null {
  let s = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(s)) s = s.split("").map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  return `#${s.toUpperCase()}`;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const safe = parseHex(hex) ?? BLACK;
  const v = Number.parseInt(safe.slice(1), 16);
  return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: l * 100 };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
  else if (max === G) h = (B - R) / d + 2;
  else h = (R - G) / d + 4;
  return { h: h * 60, s: s * 100, l: l * 100 };
}

export function hslToHex(h: number, s: number, l: number): string {
  const S = Math.max(0, Math.min(100, s)) / 100;
  const L = Math.max(0, Math.min(100, l)) / 100;
  const hue = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * L - 1)) * S;
  const hp = hue / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const m = L - c / 2;
  const ch = (n: number) => Math.round((n + m) * 255);
  return rgbToHex(ch(r), ch(g), ch(b));
}

export function formatRgb(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${r}, ${g}, ${b})`;
}

export function formatHsl(hex: string): string {
  const { h, s, l } = hexToHsl(hex);
  return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(a: string, b: string): number {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const L1 = 0.2126 * channel(A.r) + 0.7152 * channel(A.g) + 0.0722 * channel(A.b);
  const L2 = 0.2126 * channel(B.r) + 0.7152 * channel(B.g) + 0.0722 * channel(B.b);
  const hi = Math.max(L1, L2);
  const lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}

export type Grade = "AAA" | "AA" | "AA G" | "NO";

export function grade(ratio: number): Grade {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA G";
  return "NO";
}

export function bestText(bg: string): "#000000" | "#FFFFFF" {
  return contrastRatio(bg, BLACK) >= contrastRatio(bg, WHITE) ? BLACK : WHITE;
}

export function paletteCss(hexes: string[], prefix: string): string {
  const name = prefix.replace(/[^a-zA-Z0-9-_]/g, "").replace(/^-+/, "") || "meow";
  const safe = hexes.map((hex) => parseHex(hex) ?? BLACK);
  const lines = safe.map((hex, i) => `  --${name}-${i + 1}: ${hex}; /* ${formatRgb(hex)} · ${formatHsl(hex)} */`);
  lines.push(`  --${name}-degradado: linear-gradient(90deg, ${safe.join(", ")});`);
  return `:root {\n${lines.join("\n")}\n}\n`;
}

export function designCss(hexes: string[], prefix: string): { gradient: string; mosaic: string; neon: string } {
  const name = prefix.replace(/[^a-zA-Z0-9-_]/g, "").replace(/^-+/, "") || "meow";
  const safe = hexes.map((hex) => parseHex(hex) ?? BLACK);
  const gradient = `.${name}-degradado {\n  background: linear-gradient(90deg, ${safe.join(", ")});\n}\n`;
  const tiles = safe.map((hex, i) => `.${name}-mosaico > :nth-child(${i + 1}) {\n  background: ${hex};\n}\n`).join("");
  const mosaic = `.${name}-mosaico {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n}\n${tiles}`;
  const neon = safe
    .map(
      (hex, i) =>
        `.${name}-neon-${i + 1} {\n  background: #050505;\n  color: ${hex};\n  box-shadow: 0 0 18px ${hex};\n}\n`,
    )
    .join("");
  return { gradient, mosaic, neon };
}

function clamp(n: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, n));
}

function tone(h: number, s: number, l: number): { h: number; s: number; l: number } {
  return { h: ((h % 360) + 360) % 360, s: clamp(s, 8, 92), l: clamp(l, 18, 86) };
}

function targetsFor(mode: Harmony, base: number): { h: number; s: number; l: number }[] {
  const s = 58 + Math.random() * 24;
  const l = 46 + Math.random() * 12;
  const map = (offsets: number[], sat: number, light: (i: number) => number) =>
    offsets.map((d, i) => tone(base + d, sat - i * 2, light(i)));
  switch (mode) {
    case "analoga":
      return map([0, 16, -18, 34, -34], s, (i) => l + (i - 2) * 7);
    case "complementaria":
      return map([0, 180, 14, 194, -16], s, (i) => l + (i % 2 === 0 ? -8 : 10));
    case "triadica":
      return map([0, 120, 240, 16, 136], s, (i) => 36 + i * 9);
    case "monocroma":
      return [22, 36, 50, 66, 80].map((L, i) => tone(base, 28 + i * 10, L));
    case "dividida":
      return map([0, 150, 210, 18, -20], s, (i) => l + (i - 2) * 6);
    case "degradado":
      return [22, 34, 48, 62, 78].map((L, i) => tone(base, 78 - i * 6, L));
    case "neon":
      return [0, 42, 168, 198, 312].map((d, i) => ({
        h: (base + d) % 360,
        s: 92,
        l: i % 2 === 0 ? 58 : 66,
      }));
    case "mosaico":
      return [0, 36, 78, 150, 210].map((d, i) => ({
        h: (base + d) % 360,
        s: 64 + (i % 3) * 8,
        l: i % 2 === 0 ? 32 : 62,
      }));
    case "pastel":
      return [0, 24, -22, 48, -46].map((d, i) => tone(base + d, 36, 74 + (i % 2) * 4));
    case "tierra":
      return [22, 34, 48, 78, 16].map((h, i) => tone(h, 38 + i * 6, 26 + i * 11));
    default:
      return Array.from({ length: 5 }, () =>
        tone(Math.random() * 360, 48 + Math.random() * 40, 32 + Math.random() * 40),
      );
  }
}

export function remix(swatches: Swatch[], harmony: Harmony): Swatch[] {
  const anchor = swatches.find((s) => s.locked);
  const base = anchor ? hexToHsl(anchor.hex).h : Math.random() * 360;
  const targets = targetsFor(harmony, base);
  return swatches.map((s, i) =>
    s.locked ? s : { ...s, hex: hslToHex(targets[i].h, targets[i].s, targets[i].l) },
  );
}

export const TEXT_SAMPLES = [
  { id: "negro", label: "NEGRO", hex: BLACK },
  { id: "blanco", label: "BLANCO", hex: WHITE },
] as const;
