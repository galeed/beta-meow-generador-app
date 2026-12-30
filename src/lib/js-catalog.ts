export type JsField = {
  key: string;
  label: string;
  kind: "text" | "number" | "bool";
  initial: string;
};

export type JsSnippet = {
  id: string;
  group: "MEDIA" | "PÁGINA" | "DATOS" | "EVENTOS" | "AVANZADO";
  title: string;
  hint: string;
  fields: JsField[];
};

export const JS_SNIPPETS: JsSnippet[] = [
  {
    id: "audio",
    group: "MEDIA",
    title: "Reproducir audio",
    hint: "Efecto o clip corto",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/efecto.mp3" },
      { key: "volumen", label: "VOLUMEN", kind: "number", initial: "0.8" },
    ],
  },
  {
    id: "audio-clic",
    group: "MEDIA",
    title: "Audio al clic",
    hint: "Suena al pulsar un botón",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: "#play" },
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/efecto.mp3" },
      { key: "volumen", label: "VOLUMEN", kind: "number", initial: "1" },
    ],
  },
  {
    id: "musica",
    group: "MEDIA",
    title: "Reproducir música",
    hint: "Pista con volumen y bucle",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/pista.mp3" },
      { key: "volumen", label: "VOLUMEN", kind: "number", initial: "0.6" },
      { key: "bucle", label: "BUCLE", kind: "bool", initial: "true" },
    ],
  },
  {
    id: "pistas",
    group: "MEDIA",
    title: "Lista de pistas",
    hint: "Pasa a la siguiente al terminar",
    fields: [
      {
        key: "pistas",
        label: "URLS",
        kind: "text",
        initial: "https://ejemplo.com/a.mp3, https://ejemplo.com/b.mp3",
      },
      { key: "volumen", label: "VOLUMEN", kind: "number", initial: "0.7" },
    ],
  },
  {
    id: "imagen",
    group: "MEDIA",
    title: "Añadir imagen",
    hint: "Crea un img y lo inserta",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/foto.png" },
      { key: "alt", label: "ALT", kind: "text", initial: "Foto" },
      { key: "ancho", label: "ANCHO", kind: "number", initial: "320" },
      { key: "destino", label: "DESTINO", kind: "text", initial: "#galeria" },
    ],
  },
  {
    id: "video",
    group: "MEDIA",
    title: "Añadir video",
    hint: "Video con controles",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/clip.mp4" },
      { key: "ancho", label: "ANCHO", kind: "number", initial: "480" },
      { key: "destino", label: "DESTINO", kind: "text", initial: "#escena" },
    ],
  },
  {
    id: "elemento",
    group: "PÁGINA",
    title: "Crear elemento",
    hint: "Etiqueta, texto y dónde va",
    fields: [
      { key: "etiqueta", label: "ETIQUETA", kind: "text", initial: "p" },
      { key: "texto", label: "TEXTO", kind: "text", initial: "Hola" },
      { key: "destino", label: "DESTINO", kind: "text", initial: "body" },
    ],
  },
  {
    id: "clase",
    group: "PÁGINA",
    title: "Alternar clase",
    hint: "classList.toggle",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: ".tarjeta" },
      { key: "clase", label: "CLASE", kind: "text", initial: "activa" },
    ],
  },
  {
    id: "color",
    group: "PÁGINA",
    title: "Cambiar color",
    hint: "Fondo de un nodo",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: "body" },
      { key: "color", label: "COLOR", kind: "text", initial: "#3DFF8A" },
    ],
  },
  {
    id: "scroll",
    group: "PÁGINA",
    title: "Scroll suave",
    hint: "Lleva la vista a un nodo",
    fields: [{ key: "selector", label: "SELECTOR", kind: "text", initial: "#inicio" }],
  },
  {
    id: "copiar",
    group: "DATOS",
    title: "Copiar texto",
    hint: "Clipboard",
    fields: [{ key: "texto", label: "TEXTO", kind: "text", initial: "Hola" }],
  },
  {
    id: "descargar",
    group: "DATOS",
    title: "Descargar archivo",
    hint: "Enlace con download",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/archivo.png" },
      { key: "nombre", label: "NOMBRE", kind: "text", initial: "archivo.png" },
    ],
  },
  {
    id: "guardar",
    group: "DATOS",
    title: "Guardar dato",
    hint: "localStorage.setItem",
    fields: [
      { key: "clave", label: "CLAVE", kind: "text", initial: "meow" },
      { key: "valor", label: "VALOR", kind: "text", initial: "listo" },
    ],
  },
  {
    id: "leer",
    group: "DATOS",
    title: "Leer dato",
    hint: "localStorage.getItem",
    fields: [{ key: "clave", label: "CLAVE", kind: "text", initial: "meow" }],
  },
  {
    id: "json",
    group: "DATOS",
    title: "Pedir JSON",
    hint: "fetch y response.json",
    fields: [{ key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/datos.json" }],
  },
  {
    id: "tecla",
    group: "EVENTOS",
    title: "Detectar tecla",
    hint: "keydown",
    fields: [
      { key: "tecla", label: "TECLA", kind: "text", initial: "Enter" },
      { key: "mensaje", label: "MENSAJE", kind: "text", initial: "Tecla pulsada" },
    ],
  },
  {
    id: "timer",
    group: "EVENTOS",
    title: "Temporizador",
    hint: "setTimeout",
    fields: [
      { key: "ms", label: "MS", kind: "number", initial: "1500" },
      { key: "mensaje", label: "MENSAJE", kind: "text", initial: "Listo" },
    ],
  },
  {
    id: "aviso",
    group: "EVENTOS",
    title: "Notificación",
    hint: "Pide permiso y avisa",
    fields: [
      { key: "titulo", label: "TÍTULO", kind: "text", initial: "Meow" },
      { key: "mensaje", label: "MENSAJE", kind: "text", initial: "Paleta lista" },
    ],
  },
  {
    id: "debounce",
    group: "AVANZADO",
    title: "Debounce",
    hint: "Espera a que dejes de escribir",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: "#buscar" },
      { key: "ms", label: "MS", kind: "number", initial: "300" },
    ],
  },
  {
    id: "throttle",
    group: "AVANZADO",
    title: "Throttle",
    hint: "Como máximo una vez por intervalo",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: "#lienzo" },
      { key: "ms", label: "MS", kind: "number", initial: "120" },
    ],
  },
  {
    id: "reintento",
    group: "AVANZADO",
    title: "Fetch con reintento",
    hint: "Vuelve a pedir si falla",
    fields: [
      { key: "url", label: "URL", kind: "text", initial: "https://ejemplo.com/datos.json" },
      { key: "intentos", label: "INTENTOS", kind: "number", initial: "3" },
    ],
  },
  {
    id: "visible",
    group: "AVANZADO",
    title: "Al entrar en pantalla",
    hint: "IntersectionObserver",
    fields: [
      { key: "selector", label: "SELECTOR", kind: "text", initial: ".tarjeta" },
      { key: "clase", label: "CLASE", kind: "text", initial: "visible" },
      { key: "umbral", label: "UMBRAL", kind: "number", initial: "0.4" },
    ],
  },
  {
    id: "arrastre",
    group: "AVANZADO",
    title: "Arrastrar archivo",
    hint: "Suelta un archivo en la zona",
    fields: [{ key: "selector", label: "SELECTOR", kind: "text", initial: "#zona" }],
  },
  {
    id: "tema",
    group: "AVANZADO",
    title: "Tema claro u oscuro",
    hint: "Sistema y localStorage",
    fields: [{ key: "clave", label: "CLAVE", kind: "text", initial: "tema" }],
  },
  {
    id: "validar",
    group: "AVANZADO",
    title: "Validar formulario",
    hint: "checkValidity antes de enviar",
    fields: [{ key: "selector", label: "SELECTOR", kind: "text", initial: "form" }],
  },
  {
    id: "fecha",
    group: "AVANZADO",
    title: "Formatear fecha",
    hint: "Intl.DateTimeFormat",
    fields: [
      { key: "locale", label: "LOCALE", kind: "text", initial: "es-MX" },
      { key: "estilo", label: "ESTILO", kind: "text", initial: "medium" },
    ],
  },
  {
    id: "query",
    group: "AVANZADO",
    title: "Leer query string",
    hint: "URLSearchParams",
    fields: [{ key: "clave", label: "CLAVE", kind: "text", initial: "q" }],
  },
  {
    id: "paralelo",
    group: "AVANZADO",
    title: "Peticiones en paralelo",
    hint: "Promise.all",
    fields: [
      {
        key: "urls",
        label: "URLS",
        kind: "text",
        initial: "https://ejemplo.com/a.json, https://ejemplo.com/b.json",
      },
    ],
  },
  {
    id: "filtro",
    group: "AVANZADO",
    title: "Filtrar y ordenar",
    hint: "Lista de texto",
    fields: [
      { key: "lista", label: "LISTA", kind: "text", initial: "meow, ascii, css, paleta" },
      { key: "q", label: "BUSCAR", kind: "text", initial: "a" },
    ],
  },
  {
    id: "atajo",
    group: "AVANZADO",
    title: "Atajo Ctrl o Cmd",
    hint: "keydown con modificador",
    fields: [
      { key: "tecla", label: "TECLA", kind: "text", initial: "k" },
      { key: "mensaje", label: "MENSAJE", kind: "text", initial: "Paleta de comandos" },
    ],
  },
];

export function jsLit(value: string): string {
  const body = value.replaceAll("\\", "\\\\").replaceAll("'", "\\'").replaceAll("\n", "\\n").replaceAll("\r", "");
  return `'${body}'`;
}

function num(value: string, fallback: number): string {
  const n = Number(value);
  return Number.isFinite(n) ? String(n) : String(fallback);
}

function flag(value: string): string {
  return value === "true" ? "true" : "false";
}

function listLit(raw: string): string {
  const items = raw
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
  const safe = items.length ? items : ["https://ejemplo.com/pista.mp3"];
  return `[${safe.map((item) => jsLit(item)).join(", ")}]`;
}

export function renderSnippet(id: string, values: Record<string, string>): string {
  const v = (key: string, fallback = "") => values[key] ?? fallback;
  switch (id) {
    case "audio":
      return `// Reproducir audio — edita las constantes
const url = ${jsLit(v("url"))};
const volumen = ${num(v("volumen"), 0.8)};

const audio = new Audio(url);
audio.volume = volumen;
void audio.play();
`;
    case "audio-clic":
      return `// Audio al hacer clic — edita las constantes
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
    case "musica":
      return `// Reproducir música — edita las constantes
const url = ${jsLit(v("url"))};
const volumen = ${num(v("volumen"), 0.6)};
const bucle = ${flag(v("bucle", "true"))};

const musica = new Audio(url);
musica.volume = volumen;
musica.loop = bucle;
void musica.play();
`;
    case "pistas":
      return `// Lista de pistas — edita las constantes
const pistas = ${listLit(v("pistas"))};
const volumen = ${num(v("volumen"), 0.7)};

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
    case "imagen":
      return `// Añadir imagen — edita las constantes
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
    case "video":
      return `// Añadir video — edita las constantes
const url = ${jsLit(v("url"))};
const ancho = ${num(v("ancho"), 480)};
const destino = ${jsLit(v("destino", "body"))};

const video = document.createElement("video");
video.src = url;
video.controls = true;
video.width = ancho;
document.querySelector(destino)?.append(video);
`;
    case "elemento":
      return `// Crear elemento — edita las constantes
const etiqueta = ${jsLit(v("etiqueta", "p"))};
const texto = ${jsLit(v("texto"))};
const destino = ${jsLit(v("destino", "body"))};

const nodo = document.createElement(etiqueta);
nodo.textContent = texto;
document.querySelector(destino)?.append(nodo);
`;
    case "clase":
      return `// Alternar clase — edita las constantes
const selector = ${jsLit(v("selector", ".tarjeta"))};
const clase = ${jsLit(v("clase", "activa"))};

document.querySelector(selector)?.classList.toggle(clase);
`;
    case "color":
      return `// Cambiar color de fondo — edita las constantes
const selector = ${jsLit(v("selector", "body"))};
const color = ${jsLit(v("color", "#3DFF8A"))};

const nodo = document.querySelector(selector);
if (nodo instanceof HTMLElement) nodo.style.backgroundColor = color;
`;
    case "scroll":
      return `// Scroll suave — edita las constantes
const selector = ${jsLit(v("selector", "#inicio"))};

document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
`;
    case "copiar":
      return `// Copiar texto — edita las constantes
const texto = ${jsLit(v("texto"))};

async function copiar() {
  await navigator.clipboard.writeText(texto);
}
void copiar();
`;
    case "descargar":
      return `// Descargar archivo — edita las constantes
const url = ${jsLit(v("url"))};
const nombre = ${jsLit(v("nombre", "archivo"))};

const enlace = document.createElement("a");
enlace.href = url;
enlace.download = nombre;
enlace.click();
`;
    case "guardar":
      return `// Guardar dato — edita las constantes
const clave = ${jsLit(v("clave", "meow"))};
const valor = ${jsLit(v("valor"))};

localStorage.setItem(clave, valor);
`;
    case "leer":
      return `// Leer dato — edita las constantes
const clave = ${jsLit(v("clave", "meow"))};

const valor = localStorage.getItem(clave);
console.log(valor);
`;
    case "json":
      return `// Pedir JSON — edita las constantes
const url = ${jsLit(v("url"))};

async function cargar() {
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  console.log(datos);
}
void cargar();
`;
    case "tecla":
      return `// Detectar tecla — edita las constantes
const tecla = ${jsLit(v("tecla", "Enter"))};
const mensaje = ${jsLit(v("mensaje"))};

window.addEventListener("keydown", (event) => {
  if (event.key === tecla) console.log(mensaje);
});
`;
    case "timer":
      return `// Temporizador — edita las constantes
const milisegundos = ${num(v("ms"), 1500)};
const mensaje = ${jsLit(v("mensaje", "Listo"))};

window.setTimeout(() => {
  console.log(mensaje);
}, milisegundos);
`;
    case "aviso":
      return `// Notificación — edita las constantes
const titulo = ${jsLit(v("titulo", "Meow"))};
const mensaje = ${jsLit(v("mensaje"))};

void Notification.requestPermission().then((permiso) => {
  if (permiso === "granted") new Notification(titulo, { body: mensaje });
});
`;
    case "debounce":
      return `// Debounce — edita las constantes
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
    case "throttle":
      return `// Throttle — edita las constantes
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
    case "reintento":
      return `// Fetch con reintento — edita las constantes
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
    case "visible":
      return `// Al entrar en pantalla — edita las constantes
const selector = ${jsLit(v("selector", ".tarjeta"))};
const clase = ${jsLit(v("clase", "visible"))};
const umbral = ${num(v("umbral"), 0.4)};

const observador = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) entrada.target.classList.add(clase);
  }
}, { threshold: umbral });

document.querySelectorAll(selector).forEach((nodo) => observador.observe(nodo));
`;
    case "arrastre":
      return `// Arrastrar archivo — edita las constantes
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
    case "tema":
      return `// Tema claro u oscuro — edita las constantes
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
    case "validar":
      return `// Validar formulario — edita las constantes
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
      const estilos = ["full", "long", "medium", "short"];
      const estilo = estilos.includes(v("estilo", "medium")) ? v("estilo", "medium") : "medium";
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
    case "query":
      return `// Leer query string — edita las constantes
const clave = ${jsLit(v("clave", "q"))};

const params = new URLSearchParams(location.search);
const valor = params.get(clave);
console.log(valor);
`;
    case "paralelo":
      return `// Peticiones en paralelo — edita las constantes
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
    case "filtro":
      return `// Filtrar y ordenar — edita las constantes
const lista = ${listLit(v("lista"))};
const buscar = ${jsLit(v("q", ""))}.toLowerCase();

const salida = lista
  .filter((item) => item.toLowerCase().includes(buscar))
  .sort((a, b) => a.localeCompare(b, "es"));
console.log(salida);
`;
    case "atajo":
      return `// Atajo Ctrl o Cmd — edita las constantes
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
    default:
      return "// Elige una función\n";
  }
}
