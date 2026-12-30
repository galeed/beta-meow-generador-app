import { bestText, parseHex } from "@/lib/color";

export type TableStyle = "terminal" | "rayas" | "minima" | "bloque";

export const TABLE_STYLES: { id: TableStyle; label: string }[] = [
  { id: "terminal", label: "TERMINAL" },
  { id: "rayas", label: "RAYAS" },
  { id: "minima", label: "MÍNIMA" },
  { id: "bloque", label: "BLOQUE" },
];

export type TableDesign = {
  style: TableStyle;
  header: number;
  body: number;
  alt: number;
  border: number;
  ink: "auto" | "negro" | "blanco";
  striped: boolean;
  compact: boolean;
  headers: string[];
  rows: string[][];
};

export const DEFAULT_TABLE: TableDesign = {
  style: "terminal",
  header: 0,
  body: 2,
  alt: 4,
  border: 1,
  ink: "auto",
  striped: true,
  compact: false,
  headers: ["NOMBRE", "VALOR", "NOTA"],
  rows: [
    ["audio", "url", "mp3 o wav"],
    ["imagen", "src", "alt y ancho"],
    ["color", "#3DFF8A", "de la paleta"],
  ],
};

export function escHtml(value: string): string {
  return value
    .replaceAll("&", "&" + "amp;")
    .replaceAll("<", "&" + "lt;")
    .replaceAll(">", "&" + "gt;")
    .replaceAll('"', "&" + "quot;");
}

function slot(hexes: string[], index: number): string {
  return parseHex(hexes[index] ?? "") ?? "#14110E";
}

export function buildTable(design: TableDesign, hexes: string[]): { html: string; css: string } {
  const headerBg = slot(hexes, design.header);
  const bodyBg = slot(hexes, design.body);
  const altBg = slot(hexes, design.alt);
  const border = slot(hexes, design.border);
  const ink = design.ink === "negro" ? "#000000" : design.ink === "blanco" ? "#FFFFFF" : bestText(bodyBg);
  const headerInk = bestText(headerBg);
  const pad = design.compact ? "6px 8px" : "10px 12px";
  const striped = design.striped
    ? `.meow-table tbody tr:nth-child(even) td { background: ${altBg}; color: ${bestText(altBg)}; }`
    : "";

  let css = "";
  if (design.style === "bloque") {
    css = `.meow-table {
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
  } else if (design.style === "minima") {
    css = `.meow-table {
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
  } else if (design.style === "rayas") {
    css = `.meow-table {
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
  } else {
    css = `.meow-table {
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
  }

  const head = design.headers.map((cell) => `    <th>${escHtml(cell)}</th>`).join("\n");
  const body = design.rows
    .map((row) => {
      const cells = design.headers
        .map((_, index) => `    <td>${escHtml(row[index] ?? "")}</td>`)
        .join("\n");
      return `  <tr>\n${cells}\n  </tr>`;
    })
    .join("\n");

  const html = `<table class="meow-table">
  <thead>
  <tr>
${head}
  </tr>
  </thead>
  <tbody>
${body}
  </tbody>
</table>`;

  return { html, css: `/* Meow Generador App · tabla ${design.style} */\n${css}\n` };
}
