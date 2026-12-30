import { useEffect, useMemo, useState } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { downloadBlob, downloadText } from "@/lib/clipboard";
import { KIT_DEFAULTS, buildKit, type KitFile, type KitKind, type KitMeta } from "@/lib/github-kit";
import { useLab } from "@/lib/lab-state";
import { zipStore } from "@/lib/zip-store";

const FILTERS = ["TODO", "YML", "ANDROID", "LINUX", "WINDOWS", "MACOS", "MANIFIESTOS"] as const;
type Filter = (typeof FILTERS)[number];

function visible(file: KitFile, filter: Filter): boolean {
  if (filter === "TODO") return true;
  if (filter === "YML") return file.kind === "workflow";
  if (filter === "MANIFIESTOS") return file.kind === "manifest";
  return file.group === filter;
}

export function GitPanel() {
  const lab = useLab();
  const [meta, setMeta] = useState<KitMeta>(KIT_DEFAULTS);
  const [filter, setFilter] = useState<Filter>("TODO");
  const [active, setActive] = useState("android-yml");
  const [edits, setEdits] = useState<Record<string, string>>({});
  const files = useMemo(() => buildKit(meta), [meta]);
  const shown = files.filter((file) => visible(file, filter));
  const current = shown.find((file) => file.id === active) ?? shown[0] ?? files[0];
  const text = edits[current.id] ?? current.body;
  const edited = edits[current.id] !== undefined && edits[current.id] !== current.body;

  function patch(key: keyof KitMeta, value: string) {
    setMeta((prev) => ({ ...prev, [key]: value }));
  }

  function choose(file: KitFile) {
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
    const blob = zipStore(files.map((file) => ({ name: file.path, text: edits[file.id] ?? file.body })));
    downloadBlob(`${meta.slug || "meow-app"}-github.zip`, blob);
    lab.note("KIT ZIP");
  }

  useEffect(() => {
    function typing(target: EventTarget | null) {
      return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
    }
    function onKey(event: KeyboardEvent) {
      if (lab.state.lab !== "git" || typing(event.target)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "c" || event.key === "C") {
        event.preventDefault();
        lab.copy("git-file", text, `COPIADO ${current.path}`);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lab, text, current.path]);

  return (
    <div className="space-y-3">
      <Panel title="GIT.SH // DATOS DEL PROYECTO" hint="Los YAML y los manifiestos salen de aquí">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="NOMBRE">
            <input value={meta.name} onChange={(event) => patch("name", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="SLUG / BINARIO">
            <input value={meta.slug} spellCheck={false} onChange={(event) => patch("slug", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="APPLICATION ID">
            <input value={meta.appId} spellCheck={false} onChange={(event) => patch("appId", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="REPOSITORIO">
            <input value={meta.repo} spellCheck={false} onChange={(event) => patch("repo", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="VERSIÓN">
            <input value={meta.version} onChange={(event) => patch("version", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="VERSION CODE">
            <input value={meta.versionCode} onChange={(event) => patch("versionCode", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="MIN SDK">
            <input value={meta.minSdk} onChange={(event) => patch("minSdk", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="LICENCIA">
            <input value={meta.license} onChange={(event) => patch("license", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="MANTENEDOR">
            <input value={meta.maintainer} onChange={(event) => patch("maintainer", event.target.value)} className={fieldClass} />
          </Field>
          <Field label="EMAIL">
            <input value={meta.email} onChange={(event) => patch("email", event.target.value)} className={fieldClass} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="DESCRIPCIÓN">
              <input value={meta.description} onChange={(event) => patch("description", event.target.value)} className={fieldClass} />
            </Field>
          </div>
        </div>
      </Panel>

      <Panel title="ARCHIVOS // WORKFLOWS Y DEPENDENCIAS" hint="Pon cada uno en la ruta que indica el editor">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <Btn key={item} pressed={filter === item} onClick={() => setFilter(item)}>
              {item}
            </Btn>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {shown.map((file) => (
            <Btn key={file.id} pressed={file.id === current.id} onClick={() => choose(file)}>
              {file.title.toUpperCase()}
              {edits[file.id] !== undefined && edits[file.id] !== file.body ? " *" : ""}
            </Btn>
          ))}
        </div>
        <p className="mt-3 text-xs text-dim">
          Android genera un APK. Linux cubre Debian, Ubuntu, Fedora y Arch. Windows publica un exe. macOS arma un .app.
        </p>
      </Panel>

      <Panel title={current.title.toUpperCase()} hint={edited ? "EDITADO A MANO" : kindLabel(current.kind)}>
        <p className="mb-3 break-all text-xs font-bold text-accent">{current.path}</p>
        <textarea
          value={text}
          spellCheck={false}
          rows={18}
          aria-label={current.path}
          onChange={(event) => setEdits((prev) => ({ ...prev, [current.id]: event.target.value }))}
          className={fieldClass + " min-h-64 resize-y leading-relaxed"}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn flash={lab.state.copiedId === "git-file"} onClick={copyFile}>
            <Copy className="size-4" aria-hidden />
            COPIAR
          </Btn>
          <Btn onClick={downloadFile}>
            <Download className="size-4" aria-hidden />
            DESCARGAR
          </Btn>
          <Btn onClick={downloadKit}>
            <Download className="size-4" aria-hidden />
            ZIP DEL KIT
          </Btn>
          <Btn
            disabled={!edited}
            onClick={() =>
              setEdits((prev) => {
                const next = { ...prev };
                delete next[current.id];
                return next;
              })
            }
          >
            RESTAURAR
          </Btn>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copia el archivo si no estás escribiendo
        </p>
      </Panel>
    </div>
  );
}

function kindLabel(kind: KitKind): string {
  if (kind === "workflow") return "GITHUB ACTIONS";
  if (kind === "manifest") return "MANIFIESTO";
  if (kind === "build") return "DEPENDENCIA DE COMPILACIÓN";
  return "CÓDIGO QUE COMPILA EL WORKFLOW";
}
