export function stripSvg(svg: string): string {
  return svg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "");
}

export function embedSvg(dataUrl: string, width: number, height: number): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image href="${dataUrl}" width="${width}" height="${height}" />
</svg>
`;
}

function channel(n: number): string {
  return Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
}

export function pixelSvg(width: number, height: number, data: Uint8ClampedArray): string {
  const rects: string[] = [];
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
      rects.push(
        `<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="#${channel(r)}${channel(g)}${channel(b)}"${opacity}/>`,
      );
      x = end;
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">
  ${rects.join("\n  ")}
</svg>
`;
}

export function svgSize(svg: string, fallback = 512): { width: number; height: number } {
  const view = svg.match(/viewBox\s*=\s*["']\s*([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s*["']/i);
  const widthAttr = svg.match(/\bwidth\s*=\s*["']([\d.]+)/i);
  const heightAttr = svg.match(/\bheight\s*=\s*["']([\d.]+)/i);
  let width = widthAttr ? Number(widthAttr[1]) : 0;
  let height = heightAttr ? Number(heightAttr[1]) : 0;
  if ((!width || !height) && view) {
    width = width || Number(view[3]);
    height = height || Number(view[4]);
  }
  if (!width || !height || !Number.isFinite(width) || !Number.isFinite(height)) {
    return { width: fallback, height: fallback };
  }
  const cap = 1400;
  const scale = Math.min(1, cap / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
