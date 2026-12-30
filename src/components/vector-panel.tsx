import { useEffect, useRef, useState } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Kbd, Panel } from "@/components/ui";
import { downloadBlob } from "@/lib/clipboard";
import { useLab } from "@/lib/lab-state";
import { embedSvg, pixelSvg, stripSvg, svgSize } from "@/lib/vector";

type RasterMode = "incrustar" | "pixel";

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("lectura"));
    if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) reader.readAsText(file);
    else reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("imagen"));
    image.src = src;
  });
}

function kindOf(file: File): "svg" | "raster" | null {
  const name = file.name.toLowerCase();
  if (file.type === "image/svg+xml" || name.endsWith(".svg")) return "svg";
  if (
    file.type === "image/png" ||
    file.type === "image/jpeg" ||
    name.endsWith(".png") ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg")
  ) {
    return "raster";
  }
  return null;
}

async function rasterize(svg: string, type: "png" | "jpeg", quality: number): Promise<Blob> {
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
    const out = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type === "jpeg" ? "image/jpeg" : "image/png", quality),
    );
    if (!out) throw new Error("blob");
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function VectorPanel() {
  const lab = useLab();
  const [mode, setMode] = useState<RasterMode>("incrustar");
  const [detail, setDetail] = useState(48);
  const [quality, setQuality] = useState(0.92);
  const [name, setName] = useState("");
  const [svg, setSvg] = useState("");
  const [preview, setPreview] = useState("");
  const [pngUrl, setPngUrl] = useState("");
  const [note, setNote] = useState("Suelta un PNG, JPG o SVG");
  const imageRef = useRef<HTMLImageElement | null>(null);
  const dataRef = useRef("");
  const pngRef = useRef<Blob | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef("");
  const pngUrlRef = useRef("");
  const jobRef = useRef(0);

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
      if (pngUrlRef.current) URL.revokeObjectURL(pngUrlRef.current);
    };
  }, []);

  function swapPreview(next: string) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = next;
    setPreview(next);
  }

  function swapPng(blob: Blob) {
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
    const next =
      mode === "incrustar"
        ? embedSvg(dataUrl, image.naturalWidth, image.naturalHeight)
        : await pixelFrom(image, detail);
    if (job !== jobRef.current) return;
    setSvg(next);
    const png = await rasterize(next, "png", 1);
    if (job !== jobRef.current) return;
    swapPng(png);
    swapPreview(URL.createObjectURL(new Blob([next], { type: "image/svg+xml" })));
  }

  async function load(file: File) {
    const kind = kindOf(file);
    if (!kind) {
      setNote("SOLO PNG, JPG O SVG");
      lab.note("FORMATO NO VÁLIDO");
      return;
    }
    if (file.size > 8_000_000) {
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

  useEffect(() => {
    if (!imageRef.current) return;
    void paintRaster().catch(() => lab.note("NO SE PUDO TRAZAR"));
    // El trazo depende del modo y del detalle; la imagen vive en un ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, detail]);

  useEffect(() => {
    function typing(target: EventTarget | null) {
      return target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
    }
    function onKey(event: KeyboardEvent) {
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

  return (
    <div className="space-y-3">
      <Panel title="SVG.SH // PNG JPG Y SVG" hint={note}>
        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            const file = event.dataTransfer.files[0];
            if (file) void load(file).catch(() => lab.note("NO SE PUDO LEER"));
          }}
          className="flex flex-col items-start gap-3 border border-dashed border-border bg-bg p-4"
        >
          <p className="text-sm text-bright">Suelta aquí un PNG, JPG o SVG</p>
          <Btn onClick={() => inputRef.current?.click()}>ELEGIR ARCHIVO</Btn>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,.svg"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void load(file).catch(() => lab.note("NO SE PUDO LEER"));
              event.target.value = "";
            }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn pressed={mode === "incrustar"} onClick={() => setMode("incrustar")}>
            INCRUSTAR
          </Btn>
          <Btn pressed={mode === "pixel"} onClick={() => setMode("pixel")}>
            TRAZO PIXEL
          </Btn>
        </div>
        <label className="mt-3 block space-y-1">
          <span className="text-xs font-bold text-dim">DETALLE DEL TRAZO {detail}px</span>
          <input
            type="range"
            min={16}
            max={72}
            value={detail}
            onChange={(event) => setDetail(Number(event.target.value))}
          />
        </label>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copiar SVG
        </p>
      </Panel>

      <Panel title="VISTA // ENTRADA Y SALIDA" hint={name || "sin archivo"}>
        <div className="grid gap-3 sm:grid-cols-2">
          <figure className="min-w-0 border border-border bg-bg p-3">
            <figcaption className="mb-2 text-xs font-bold text-dim">SVG</figcaption>
            {preview ? (
              <img src={preview} alt="SVG convertido" className="max-h-72 max-w-full" />
            ) : (
              <p className="text-sm text-dim">Todavía no hay dibujo.</p>
            )}
          </figure>
          <figure className="min-w-0 border border-border bg-bg p-3">
            <figcaption className="mb-2 text-xs font-bold text-dim">PNG</figcaption>
            {pngUrl ? (
              <img src={pngUrl} alt="PNG convertido" className="max-h-72 max-w-full" />
            ) : (
              <p className="text-sm text-dim">El PNG aparece al convertir.</p>
            )}
          </figure>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn
            flash={lab.state.copiedId === "svg-code"}
            disabled={!svg}
            onClick={() => lab.copy("svg-code", svg, "SVG COPIADO")}
          >
            <Copy className="size-4" aria-hidden />
            COPIAR SVG
          </Btn>
          <Btn
            disabled={!svg}
            onClick={() => {
              downloadBlob(`${name || "meow"}.svg`, new Blob([svg], { type: "image/svg+xml" }));
              lab.note("SVG DESCARGADO");
            }}
          >
            <Download className="size-4" aria-hidden />
            SVG
          </Btn>
          <Btn
            disabled={!svg}
            onClick={() => {
              if (!pngRef.current) return;
              downloadBlob(`${name || "meow"}.png`, pngRef.current);
              lab.note("PNG DESCARGADO");
            }}
          >
            <Download className="size-4" aria-hidden />
            PNG
          </Btn>
          <Btn
            disabled={!svg}
            onClick={() => {
              void rasterize(svg, "jpeg", quality).then((blob) => {
                downloadBlob(`${name || "meow"}.jpg`, blob);
                lab.note("JPG DESCARGADO");
              });
            }}
          >
            <Download className="size-4" aria-hidden />
            JPG
          </Btn>
        </div>
        <label className="mt-3 block max-w-xs space-y-1">
          <span className="text-xs font-bold text-dim">CALIDAD JPG {Math.round(quality * 100)}</span>
          <input
            type="range"
            min={60}
            max={100}
            value={Math.round(quality * 100)}
            onChange={(event) => setQuality(Number(event.target.value) / 100)}
          />
        </label>
      </Panel>
    </div>
  );
}

async function pixelFrom(image: HTMLImageElement, maxSide: number): Promise<string> {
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
