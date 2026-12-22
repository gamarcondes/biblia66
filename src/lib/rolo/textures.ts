// Texturas desenhadas em canvas: nenhuma imagem é baixada para a cena.
import { CanvasTexture, SRGBColorSpace, RepeatWrapping } from "three";

export type PageData = {
  verses: string[];
  words: { termo: string; original: string; significado: string }[];
};

// Gênesis 1.1–14, texto consonantal hebraico (domínio público), sem vogais, como nos rolos.
const HEBREW = `בראשית ברא אלהים את השמים ואת הארץ
והארץ היתה תהו ובהו וחשך על פני תהום ורוח אלהים מרחפת על פני המים
ויאמר אלהים יהי אור ויהי אור
וירא אלהים את האור כי טוב ויבדל אלהים בין האור ובין החשך
ויקרא אלהים לאור יום ולחשך קרא לילה ויהי ערב ויהי בקר יום אחד
ויאמר אלהים יהי רקיע בתוך המים ויהי מבדיל בין מים למים
ויעש אלהים את הרקיע ויבדל בין המים אשר מתחת לרקיע ובין המים אשר מעל לרקיע ויהי כן
ויקרא אלהים לרקיע שמים ויהי ערב ויהי בקר יום שני
ויאמר אלהים יקוו המים מתחת השמים אל מקום אחד ותראה היבשה ויהי כן
ויקרא אלהים ליבשה ארץ ולמקוה המים קרא ימים וירא אלהים כי טוב
ויאמר אלהים תדשא הארץ דשא עשב מזריע זרע עץ פרי עשה פרי למינו אשר זרעו בו על הארץ ויהי כן
ותוצא הארץ דשא עשב מזריע זרע למינהו ועץ עשה פרי אשר זרעו בו למינהו וירא אלהים כי טוב
ויהי ערב ויהי בקר יום שלישי
ויאמר אלהים יהי מארת ברקיע השמים להבדיל בין היום ובין הלילה והיו לאתת ולמועדים ולימים ושנים`
  .split(/\s+/);

export const FAMILY = '"Frank Ruhl Libre"';
const INK = "#2b1c12";
const RED = "#a5381a";

// Gerador fixo: a mesma folha a cada visita.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
}
function texture(c: HTMLCanvasElement, aniso: number) {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

/** Fibras cruzadas do papiro, usadas na cor e no relevo. */
function fibers(g: CanvasRenderingContext2D, w: number, h: number, n: number, dark: string, light: string, r: () => number) {
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const horiz = r() < 0.62;
    const len = (0.08 + r() * 0.5) * (horiz ? w : h);
    const x = r() * w - (horiz ? len / 2 : 0), y = r() * h - (horiz ? 0 : len / 2);
    const drift = (r() - 0.5) * 5;
    g.strokeStyle = r() < 0.55 ? dark : light;
    g.globalAlpha = 0.04 + r() * 0.15;
    g.lineWidth = 0.5 + r() * 2.2;
    g.beginPath();
    g.moveTo(x, y);
    if (horiz) g.quadraticCurveTo(x + len / 2, y + drift, x + len, y + drift * 0.4);
    else g.quadraticCurveTo(x + drift, y + len / 2, x + drift * 0.4, y + len);
    g.stroke();
  }
  g.globalAlpha = 1;
}

function papyrusBase(w: number, h: number, seed: number) {
  const [c, g] = canvas(w, h);
  const r = rng(seed);
  g.fillStyle = "#dfc793";
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const x = r() * w, y = r() * h, rad = (0.08 + r() * 0.28) * h;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, r() < 0.5 ? "rgba(150,100,45,.13)" : "rgba(255,240,200,.2)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  fibers(g, w, h, Math.round((w * h) / 900), "#8a5f2c", "#fff3cf", r);
  // Bordas gastas
  const edge = h * 0.05;
  for (const [x0, y0, x1, y1] of [[0, 0, 0, edge], [0, h, 0, h - edge]]) {
    const grd = g.createLinearGradient(x0, y0, x1, y1);
    grd.addColorStop(0, "rgba(95,55,20,.4)");
    grd.addColorStop(1, "rgba(95,55,20,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  }
  return [c, g] as const;
}

/** Colunas em hebraico, da direita para a esquerda e justificadas, como no rolo. */
function hebrewColumns(g: CanvasRenderingContext2D, w: number, h: number, cols: number, size: number) {
  g.font = `500 ${size}px ${FAMILY}`;
  g.direction = "rtl";
  g.textAlign = "right";
  g.textBaseline = "alphabetic";
  const mx = w * (cols > 1 ? 0.045 : 0.1), gap = w * 0.045;
  const top = h * 0.13, bottom = h * 0.9, lh = size * 1.52;
  const cw = (w - mx * 2 - gap * (cols - 1)) / cols;
  let i = 0;
  const next = () => HEBREW[i % HEBREW.length];
  for (let c = 0; c < cols; c++) {
    const right = w - mx - c * (cw + gap);
    for (let y = top + size; y < bottom; y += lh) {
      const line: number[] = [];
      let width = 0;
      const space = size * 0.3;
      while (i < HEBREW.length) {
        const ww = g.measureText(next()).width;
        if (line.length && width + space * line.length + ww > cw) break;
        line.push(i++);
        width += ww;
      }
      if (!line.length) return;
      const last = i >= HEBREW.length;
      const sp = last || line.length < 2 ? space : (cw - width) / (line.length - 1);
      let x = right;
      for (const k of line) {
        g.fillStyle = k === 0 ? RED : INK;
        g.globalAlpha = 0.86 + ((k * 37) % 13) / 100;
        g.fillText(HEBREW[k], x, y);
        x -= g.measureText(HEBREW[k]).width + sp;
      }
      g.globalAlpha = 1;
    }
  }
}

export function scrollFront(portrait: boolean, scale: number, aniso: number) {
  const w = Math.round((portrait ? 1024 : 2048) * scale), h = Math.round((portrait ? 1484 : 1280) * scale);
  const [c, g] = papyrusBase(w, h, 7);
  hebrewColumns(g, w, h, portrait ? 1 : 3, (portrait ? 74 : 50) * scale);
  return texture(c, aniso);
}
export function scrollBack(portrait: boolean, aniso: number) {
  const [c, g] = papyrusBase(portrait ? 512 : 1024, portrait ? 742 : 640, 21);
  g.fillStyle = "rgba(120,75,30,.14)";
  g.fillRect(0, 0, c.width, c.height);
  return texture(c, aniso);
}
export function fiberBump() {
  const [c, g] = canvas(512, 512);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 512, 512);
  fibers(g, 512, 512, 900, "#101010", "#f4f4f4", rng(3));
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}
export function pageEdges() {
  const [c, g] = canvas(8, 128);
  const r = rng(11);
  for (let y = 0; y < 128; y++) {
    const v = 200 + r() * 45 - (y % 5 === 0 ? 45 : 0);
    g.fillStyle = `rgb(${v},${v * 0.92},${v * 0.78})`;
    g.fillRect(0, y, 8, 1);
  }
  const t = texture(c, 1);
  t.wrapS = RepeatWrapping;
  return t;
}

// ── Páginas do livro ────────────────────────────────────────────
function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number, draw = true) {
  let line = "";
  for (const word of text.split(" ")) {
    const t = line ? `${line} ${word}` : word;
    if (g.measureText(t).width > max && line) {
      if (draw) g.fillText(line, x, y);
      line = word; y += lh;
    } else line = t;
  }
  if (draw) g.fillText(line, x, y);
  return y + lh;
}
function paper(w: number, h: number, spineLeft: boolean) {
  const [c, g] = canvas(w, h);
  g.fillStyle = "#f5ecd9";
  g.fillRect(0, 0, w, h);
  fibers(g, w, h, 500, "#c9b48d", "#ffffff", rng(5));
  const grd = g.createLinearGradient(spineLeft ? 0 : w, 0, spineLeft ? w * 0.14 : w * 0.86, 0);
  grd.addColorStop(0, "rgba(80,50,20,.42)");
  grd.addColorStop(1, "rgba(80,50,20,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
  g.textBaseline = "alphabetic";
  return [c, g] as const;
}
/** Versículos numerados, com as primeiras palavras em vermelho (as mesmas marcadas no rolo). */
function verses(g: CanvasRenderingContext2D, list: string[], x: number, y: number, max: number, size: number) {
  const lh = size * 1.42;
  let cx = x;
  list.forEach((v, n) => {
    const tokens = v.split(" ").map((t, i) => ({ t, red: n === 0 && i < 2, num: false }));
    tokens.unshift({ t: String(n + 1), red: true, num: true });
    for (const { t, red, num } of tokens) {
      g.font = num ? `600 ${size * 0.56}px ${FAMILY}` : `400 ${size}px ${FAMILY}`;
      const ww = g.measureText(t).width;
      if (cx + ww > x + max) { cx = x; y += lh; }
      g.fillStyle = red ? RED : INK;
      g.fillText(t, cx, num ? y - size * 0.32 : y);
      cx += ww + size * (num ? 0.14 : 0.25);
    }
  });
  return y + lh;
}
function words(g: CanvasRenderingContext2D, list: PageData["words"], x: number, y: number, max: number, size: number, limit: number) {
  for (const w of list) {
    g.font = `400 ${size * 0.82}px ${FAMILY}`;
    if (wrap(g, w.significado, x, y + size * 1.25, max, size * 1.16, false) > limit) return y;
    g.font = `600 ${size * 1.12}px ${FAMILY}`;
    g.fillStyle = INK;
    g.fillText(w.termo, x, y);
    const tw = g.measureText(w.termo).width;
    g.font = `400 ${size}px ${FAMILY}`;
    g.fillStyle = RED;
    g.fillText(w.original, x + tw + size * 0.5, y);
    g.font = `400 ${size * 0.82}px ${FAMILY}`;
    g.fillStyle = "#4a3a2c";
    y = wrap(g, w.significado, x, y + size * 1.25, max, size * 1.16) + size * 1.05;
  }
  return y;
}

export function textPage(d: PageData, scale: number, aniso: number) {
  const w = 1024 * scale, h = 1280 * scale;
  const [c, g] = paper(w, h, false);
  const m = w * 0.1;
  g.fillStyle = INK;
  g.font = `600 ${74 * scale}px ${FAMILY}`;
  g.fillText("Gênesis 1", m, h * 0.13);
  verses(g, d.verses, m, h * 0.22, w * 0.76, 46 * scale);
  return texture(c, aniso);
}
export function studyPage(d: PageData, scale: number, aniso: number) {
  const w = 1024 * scale, h = 1280 * scale;
  const [c, g] = paper(w, h, true);
  const m = w * 0.14;
  g.fillStyle = INK;
  g.font = `600 ${60 * scale}px ${FAMILY}`;
  g.fillText("Palavras no original", m, h * 0.13);
  words(g, d.words, m, h * 0.225, w * 0.76, 44 * scale, h * 0.97);
  return texture(c, aniso);
}
/** No celular há uma página só: texto em cima, explicação embaixo. */
export function mobilePage(d: PageData, scale: number, aniso: number) {
  const w = 1024 * scale, h = 1484 * scale;
  const [c, g] = paper(w, h, true);
  const m = w * 0.115, max = w * 0.8;
  g.fillStyle = INK;
  g.font = `600 ${84 * scale}px ${FAMILY}`;
  g.fillText("Gênesis 1", m, h * 0.1);
  const y = verses(g, d.verses.slice(0, 2), m, h * 0.17, max, 58 * scale);
  g.fillStyle = "#ecdcbb";
  g.fillRect(m - 30 * scale, y + 2 * scale, max + 50 * scale, h * 0.965 - y);
  g.fillStyle = RED;
  g.fillRect(m - 30 * scale, y + 2 * scale, 7 * scale, h * 0.965 - y);
  words(g, d.words, m, y + 78 * scale, max - 10 * scale, 50 * scale, h * 0.985);
  return texture(c, aniso);
}
