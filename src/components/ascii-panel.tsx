import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { useLab } from "@/lib/lab-state";
import { ASCII_LAYOUTS, colorAtFactory, paintLine, renderAscii } from "@/lib/ascii";
import { downloadAsciiPng, type PngBackdrop } from "@/lib/ascii-png";

export function AsciiPanel() {
  const lab = useLab();
  const { state } = lab;
  const lines = renderAscii(state.asciiText, state.asciiLayout);
  const colors = state.swatches.map((sw) => sw.hex);
  const [frame, setFrame] = useState(true);
  const [scan, setScan] = useState(true);
  const [backdrop, setBackdrop] = useState<PngBackdrop>("tema");
  const [scale, setScale] = useState<2 | 3 | 4>(3);
  const [title, setTitle] = useState("MEOW ASCII");
  const sample = colors[state.active] ?? colors[0] ?? "#0a120b";
  const stageStyle =
    backdrop === "muestra"
      ? { background: sample }
      : backdrop === "transparente"
        ? {
            backgroundColor: "#111111",
            backgroundImage:
              "linear-gradient(45deg, #2a2a2a 25%, transparent 25%), linear-gradient(-45deg, #2a2a2a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2a2a2a 75%), linear-gradient(-45deg, transparent 75%, #2a2a2a 75%)",
            backgroundSize: "16px 16px",
            backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
          }
        : undefined;

  return (
    <div className="space-y-3">
      <Panel title="ASCII.SH // BANNER" hint="Clic en el bloque para copiar plano">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1">
            <Field label="TEXTO">
              <input
                value={state.asciiText}
                maxLength={42}
                spellCheck={false}
                onChange={(event) => lab.setAsciiText(event.target.value)}
                className={fieldClass}
                placeholder="MEOW"
              />
            </Field>
          </div>
          <p className="pb-2 text-xs text-dim">{state.asciiText.length}/42</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {ASCII_LAYOUTS.map((layout) => (
            <Btn
              key={layout.id}
              pressed={state.asciiLayout === layout.id}
              onClick={() => lab.setAsciiLayout(layout.id)}
            >
              {layout.label}
            </Btn>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Btn pressed={state.asciiColor} onClick={() => lab.setAsciiColor(!state.asciiColor)}>
            {state.asciiColor ? "CON COLOR" : "SIN COLOR"}
          </Btn>
          {(["linea", "caracter", "solido"] as const).map((mode) => (
            <Btn key={mode} pressed={state.asciiMode === mode} onClick={() => lab.setAsciiMode(mode)} disabled={!state.asciiColor}>
              {mode === "linea" ? "POR LÍNEA" : mode === "caracter" ? "POR SIGNO" : "SÓLIDO"}
            </Btn>
          ))}
        </div>
        {state.asciiColor && state.asciiMode === "solido" ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {colors.map((hex, index) => (
              <button
                key={hex + index}
                type="button"
                aria-label={`Color sólido ${index + 1}`}
                onClick={() => lab.setAsciiSolid(index)}
                className={
                  "size-11 border " + (state.asciiSolid === index ? "border-border-active" : "border-border")
                }
                style={{ background: hex }}
              />
            ))}
          </div>
        ) : null}
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copiar plano
          <Kbd>A</Kbd> copiar ANSI
          <Kbd>D</Kbd> descargar txt
        </p>
      </Panel>

      <Panel title="VISTA // MARCO DE LA APP" hint={lines.length ? `${lines.length} líneas` : "Escribe un texto"}>
        <div className={"relative border border-border " + (backdrop === "tema" ? "bg-bg" : "")} style={stageStyle}>
          {frame ? (
            <div className="flex items-center gap-2 border-b border-border bg-status px-3 py-2">
              <span className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-dim" />
                <span className="size-2.5 rounded-full bg-fg" />
                <span className="size-2.5 rounded-full bg-accent" />
              </span>
              <p className="min-w-0 truncate text-xs font-bold text-bright">{title || "MEOW ASCII"}</p>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => lab.copyAscii(false)}
            className={
              "block w-full overflow-x-auto p-3 text-left " +
              (state.copiedId === "ascii-plain" ? "meow-flash" : "")
            }
          >
            {lines.length === 0 ? (
              <span className="text-sm text-dim">Nada que dibujar todavía.</span>
            ) : (
              <pre className="text-xs leading-none text-bright sm:text-sm">
                {lines.map((line, lineIndex) => {
                  if (!line) return <div key={lineIndex}>&nbsp;</div>;
                  const colorAt = colorAtFactory(state.asciiMode, colors, state.asciiSolid, lineIndex);
                  const runs = state.asciiColor ? paintLine(line, (i) => colorAt(i)) : [{ text: line, color: null }];
                  return (
                    <div key={lineIndex}>
                      {runs.map((run, runIndex) => (
                        <span key={runIndex} style={run.color ? { color: run.color } : undefined}>
                          {run.text}
                        </span>
                      ))}
                    </div>
                  );
                })}
              </pre>
            )}
          </button>
          {scan && backdrop !== "transparente" ? <div className="art-scan" aria-hidden /> : null}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="TÍTULO DEL MARCO">
            <input value={title} maxLength={42} spellCheck={false} onChange={(event) => setTitle(event.target.value)} className={fieldClass} />
          </Field>
          <div className="flex flex-wrap items-end gap-2">
            <Btn pressed={frame} onClick={() => setFrame((value) => !value)}>
              {frame ? "CON MARCO" : "SIN MARCO"}
            </Btn>
            <Btn pressed={scan} onClick={() => setScan((value) => !value)}>
              {scan ? "SCAN" : "SIN SCAN"}
            </Btn>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["tema", "FONDO TEMA"],
              ["muestra", "MUESTRA"],
              ["transparente", "TRANSPARENTE"],
            ] as const
          ).map(([id, label]) => (
            <Btn key={id} pressed={backdrop === id} onClick={() => setBackdrop(id)}>
              {label}
            </Btn>
          ))}
          {([2, 3, 4] as const).map((value) => (
            <Btn key={value} pressed={scale === value} onClick={() => setScale(value)}>
              {value}×
            </Btn>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn flash={state.copiedId === "ascii-plain"} onClick={() => lab.copyAscii(false)}>
            <Copy className="size-4" aria-hidden />
            COPIAR
          </Btn>
          <Btn flash={state.copiedId === "ascii-ansi"} onClick={() => lab.copyAscii(true)}>
            <Copy className="size-4" aria-hidden />
            COPIAR ANSI
          </Btn>
          <Btn onClick={() => lab.downloadAscii(false)}>
            <Download className="size-4" aria-hidden />
            TXT
          </Btn>
          <Btn onClick={() => lab.downloadAscii(true)}>
            <Download className="size-4" aria-hidden />
            TXT COLOR
          </Btn>
          <Btn
            onClick={() => {
              void downloadAsciiPng({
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
                title,
              }).then((ok) => lab.note(ok ? `PNG ${scale}×` : "NADA QUE DIBUJAR"));
            }}
          >
            <Download className="size-4" aria-hidden />
            PNG {scale}×
          </Btn>
        </div>
        <p className="mt-3 text-xs text-dim">El PNG sale con el marco y el fondo que ves. 3× y 4× son alta resolución.</p>
      </Panel>
    </div>
  );
}
