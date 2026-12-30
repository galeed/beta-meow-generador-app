import { useEffect, useMemo, useState } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { downloadText } from "@/lib/clipboard";
import { useLab } from "@/lib/lab-state";
import { JS_SNIPPETS, renderSnippet, type JsSnippet } from "@/lib/js-catalog";

const GROUPS = ["MEDIA", "PÁGINA", "DATOS", "EVENTOS", "AVANZADO"] as const;

function initialValues(): Record<string, Record<string, string>> {
  const bag: Record<string, Record<string, string>> = {};
  for (const snippet of JS_SNIPPETS) {
    bag[snippet.id] = Object.fromEntries(snippet.fields.map((field) => [field.key, field.initial]));
  }
  return bag;
}

export function JsPanel() {
  const lab = useLab();
  const [id, setId] = useState(JS_SNIPPETS[0].id);
  const [group, setGroup] = useState<(typeof GROUPS)[number] | "TODO">("TODO");
  const [values, setValues] = useState(initialValues);
  const snippet = JS_SNIPPETS.find((item) => item.id === id) ?? JS_SNIPPETS[0];
  const code = useMemo(() => renderSnippet(snippet.id, values[snippet.id] ?? {}), [snippet.id, values]);
  const visible = JS_SNIPPETS.filter((item) => group === "TODO" || item.group === group);

  function setField(key: string, value: string) {
    setValues((current) => ({
      ...current,
      [snippet.id]: { ...current[snippet.id], [key]: value.slice(0, 240) },
    }));
  }

  function choose(next: JsSnippet) {
    setId(next.id);
    lab.note(next.title.toUpperCase());
  }

  useEffect(() => {
    function typing(target: EventTarget | null) {
      return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
    }
    function onKey(event: KeyboardEvent) {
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

  return (
    <div className="space-y-3">
      <Panel title="JS.SH // CATÁLOGO" hint="Las constantes de arriba son lo que cambias">
        <div className="flex flex-wrap gap-2">
          <Btn pressed={group === "TODO"} onClick={() => setGroup("TODO")}>
            TODO
          </Btn>
          {GROUPS.map((item) => (
            <Btn key={item} pressed={group === item} onClick={() => setGroup(item)}>
              {item}
            </Btn>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {visible.map((item) => (
            <Btn key={item.id} pressed={item.id === snippet.id} onClick={() => choose(item)}>
              {item.title.toUpperCase()}
            </Btn>
          ))}
        </div>
      </Panel>

      <div className="grid min-w-0 gap-3 lg:grid-cols-2">
        <Panel title={snippet.title.toUpperCase()} hint={snippet.hint}>
          <div className="grid gap-3">
            {snippet.fields.map((field) =>
              field.kind === "bool" ? (
                <div key={field.key} className="space-y-1">
                  <span className="text-xs font-bold text-dim">{field.label}</span>
                  <div className="flex gap-2">
                    <Btn
                      pressed={(values[snippet.id]?.[field.key] ?? "false") === "true"}
                      onClick={() => setField(field.key, "true")}
                    >
                      SÍ
                    </Btn>
                    <Btn
                      pressed={(values[snippet.id]?.[field.key] ?? "false") !== "true"}
                      onClick={() => setField(field.key, "false")}
                    >
                      NO
                    </Btn>
                  </div>
                </div>
              ) : (
                <Field key={field.key} label={field.label}>
                  <input
                    value={values[snippet.id]?.[field.key] ?? ""}
                    type={field.kind === "number" ? "number" : "text"}
                    step={field.kind === "number" ? "0.1" : undefined}
                    onChange={(event) => setField(field.key, event.target.value)}
                    className={fieldClass}
                  />
                </Field>
              ),
            )}
          </div>
        </Panel>

        <Panel title="CÓDIGO // LISTO PARA PEGAR" hint="Copia y cambia las constantes si quieres">
          <div className="flex flex-wrap gap-2">
            <Btn flash={lab.state.copiedId === "js-code"} onClick={() => lab.copy("js-code", code, "JS COPIADO")}>
              <Copy className="size-4" aria-hidden />
              COPIAR
            </Btn>
            <Btn
              onClick={() => {
                downloadText(`meow-${snippet.id}.js`, code, "text/javascript;charset=utf-8");
                lab.note("JS DESCARGADO");
              }}
            >
              <Download className="size-4" aria-hidden />
              .JS
            </Btn>
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
            <Kbd>C</Kbd> copiar función
          </p>
          <pre className="mt-3 max-h-96 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright">
            {code}
          </pre>
        </Panel>
      </div>
    </div>
  );
}
