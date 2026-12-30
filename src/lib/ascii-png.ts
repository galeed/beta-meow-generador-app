import { colorAtFactory, paintLine, type AsciiColorMode } from "@/lib/ascii";
import { downloadBlob } from "@/lib/clipboard";

export type PngBackdrop = "tema" | "transparente" | "muestra";

export type AsciiPngOptions = {
  lines: string[];
  colors: string[];
  mode: AsciiColorMode;
  solid: number;
  colored: boolean;
  frame: boolean;
  scan: boolean;
  backdrop: PngBackdrop;
  sample: string;
  scale: 2 | 3 | 4;
  title: string;
};

function themeColor(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export async function downloadAsciiPng(options: AsciiPngOptions): Promise<boolean> {
  const { lines } = options;
  if (!lines.length) return false;
  const scale = options.scale;
  const fontSize = 16 * scale;
  const font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
  try {
    await document.fonts.load(font);
  } catch {
    /* la fuente de reserva sigue sirviendo */
  }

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
    const dots = [dim, fg, accent];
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
    ctx.globalAlpha = 0.22;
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
    const runs = options.colored ? paintLine(line, (index) => colorAt(index)) : [{ text: line, color: null }];
    let x = pad;
    for (const run of runs) {
      ctx.fillStyle = run.color ?? fg;
      ctx.fillText(run.text, x, y);
      x += ctx.measureText(run.text).width;
    }
  });

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return false;
  downloadBlob("meow-ascii.png", blob);
  return true;
}
