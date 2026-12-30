import { useEffect, useMemo, useRef, useState } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { downloadText } from "@/lib/clipboard";
import { useLab } from "@/lib/lab-state";
import { DEFAULT_TABLE, TABLE_STYLES, buildTable, type TableDesign, type TableStyle } from "@/lib/table-gen";

function Stage({ html, css }: { html: string; css: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{display:block;overflow:auto}${css}</style>${html}`;
  }, [html, css]);
  return <div ref={host} className="min-h-40" />;
}

function SlotRow({
  label,
  value,
  hexes,
  onPick,
}: {
  label: string;
  value: number;
  hexes: string[];
  onPick: (index: number) => void;
}) {
  return (
    <div className="space-y-1">
      <span className="text-xs font-bold text-dim">{label}</span>
      <div className="flex flex-wrap gap-2">
        {hexes.map((hex, index) => (
          <button
            key={`${label}-${index}`}
            type="button"
            aria-label={`${label} ${index + 1}`}
            aria-pressed={value === index}
            onClick={() => onPick(index)}
            className={"size-11 border " + (value === index ? "border-border-active" : "border-border")}
            style={{ background: hex }}
          />
        ))}
      </div>
    </div>
  );
}

export function TablePanel() {
  const lab = useLab();
  const [design, setDesign] = useState<TableDesign>(DEFAULT_TABLE);
  const hexes = lab.state.swatches.map((sw) => sw.hex);
  const piece = useMemo(() => buildTable(design, hexes), [design, hexes]);

  function patch(partial: Partial<TableDesign>) {
    setDesign((current) => ({ ...current, ...partial }));
  }

  function setHeader(index: number, value: string) {
    patch({ headers: design.headers.map((cell, i) => (i === index ? value.slice(0, 32) : cell)) });
  }

  function setCell(row: number, index: number, value: string) {
    patch({
      rows: design.rows.map((cells, r) =>
        r === row ? cells.map((cell, c) => (c === index ? value.slice(0, 48) : cell)) : cells,
      ),
    });
  }

  function addCol() {
    if (design.headers.length >= 6) return;
    patch({
      headers: [...design.headers, `COL ${design.headers.length + 1}`],
      rows: design.rows.map((row) => [...row, ""]),
    });
  }

  function dropCol() {
    if (design.headers.length <= 1) return;
    patch({
      headers: design.headers.slice(0, -1),
      rows: design.rows.map((row) => row.slice(0, -1)),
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

  useEffect(() => {
    function typing(target: EventTarget | null) {
      return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
    }
    function onKey(event: KeyboardEvent) {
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

  return (
    <div className="space-y-3">
      <Panel title="VISTA // TABLA" hint="El HTML sale de este diseño">
        <div className="overflow-x-auto border border-border bg-bg p-3">
          <Stage html={piece.html} css={piece.css} />
        </div>
      </Panel>

      <div className="grid min-w-0 gap-3 lg:grid-cols-2">
        <Panel title="DATOS" hint="Edita celdas">
          <div className="flex flex-wrap gap-2">
            <Btn onClick={addCol}>+ COLUMNA</Btn>
            <Btn onClick={dropCol}>- COLUMNA</Btn>
            <Btn onClick={addRow}>+ FILA</Btn>
            <Btn onClick={dropRow}>- FILA</Btn>
          </div>
          <div className="mt-3 min-w-0 overflow-x-auto">
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${design.headers.length}, minmax(7rem, 1fr))` }}
            >
            {design.headers.map((header, index) => (
              <input
                key={`h-${index}`}
                value={header}
                aria-label={`Encabezado ${index + 1}`}
                onChange={(event) => setHeader(index, event.target.value)}
                className={fieldClass + " font-bold"}
              />
            ))}
            {design.rows.map((row, r) =>
              design.headers.map((_, c) => (
                <input
                  key={`${r}-${c}`}
                  value={row[c] ?? ""}
                  aria-label={`Fila ${r + 1} columna ${c + 1}`}
                  onChange={(event) => setCell(r, c, event.target.value)}
                  className={fieldClass}
                />
              )),
            )}
            </div>
          </div>
        </Panel>

        <Panel title="ESTILO" hint="Colores de la paleta">
          <div className="flex flex-wrap gap-2">
            {TABLE_STYLES.map((style) => (
              <Btn
                key={style.id}
                pressed={design.style === style.id}
                onClick={() => patch({ style: style.id as TableStyle, striped: style.id !== "rayas" ? design.striped : true })}
              >
                {style.label}
              </Btn>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <SlotRow label="CABECERA" value={design.header} hexes={hexes} onPick={(header) => patch({ header })} />
            <SlotRow label="CUERPO" value={design.body} hexes={hexes} onPick={(body) => patch({ body })} />
            <SlotRow label="RAYA" value={design.alt} hexes={hexes} onPick={(alt) => patch({ alt })} />
            <SlotRow label="BORDE" value={design.border} hexes={hexes} onPick={(border) => patch({ border })} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Btn pressed={design.striped} onClick={() => patch({ striped: !design.striped })}>
              RAYAS
            </Btn>
            <Btn pressed={design.compact} onClick={() => patch({ compact: !design.compact })}>
              COMPACTA
            </Btn>
            {(
              [
                ["auto", "TEXTO AUTO"],
                ["negro", "NEGRO"],
                ["blanco", "BLANCO"],
              ] as const
            ).map(([id, label]) => (
              <Btn key={id} pressed={design.ink === id} onClick={() => patch({ ink: id })}>
                {label}
              </Btn>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="CÓDIGO // HTML + CSS" hint="Copia la tabla entera">
        <div className="flex flex-wrap gap-2">
          <Btn flash={lab.state.copiedId === "tabla-html"} onClick={() => lab.copy("tabla-html", piece.html, "HTML COPIADO")}>
            <Copy className="size-4" aria-hidden />
            HTML
          </Btn>
          <Btn flash={lab.state.copiedId === "tabla-css"} onClick={() => lab.copy("tabla-css", piece.css, "CSS COPIADO")}>
            <Copy className="size-4" aria-hidden />
            CSS
          </Btn>
          <Btn flash={lab.state.copiedId === "tabla-both"} onClick={() => lab.copy("tabla-both", both, "TABLA COPIADA")}>
            <Copy className="size-4" aria-hidden />
            AMBOS
          </Btn>
          <Btn
            onClick={() => {
              downloadText("meow-tabla.html", `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><style>\n${piece.css}</style></head><body>\n${piece.html}\n</body></html>\n`, "text/html;charset=utf-8");
              lab.note("TABLA DESCARGADA");
            }}
          >
            <Download className="size-4" aria-hidden />
            HTML
          </Btn>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copiar HTML y CSS
        </p>
        <Field label="HTML">
          <pre className="mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-bright">{piece.html}</pre>
        </Field>
        <Field label="CSS">
          <pre className="mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-fg">{piece.css}</pre>
        </Field>
      </Panel>
    </div>
  );
}
