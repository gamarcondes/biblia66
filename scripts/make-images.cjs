// Gera public/og.png (1200x630) e ícones PNG a partir de HTML, usando o Chromium do Playwright.
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const font = (f) => "file://" + path.resolve("node_modules", f);
const css = `
@font-face{font-family:C;src:url(${font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2")})}
@font-face{font-family:CI;src:url(${font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2")})}
@font-face{font-family:I;src:url(${font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")})}
*{margin:0;box-sizing:border-box}`;
const og = `<html><head><style>${css}
body{width:1200px;height:630px;background:#fbf7f1;font-family:I;display:flex;flex-direction:column;justify-content:center;padding:80px 90px;position:relative;overflow:hidden}
body:before{content:"";position:absolute;right:-160px;top:-160px;width:620px;height:620px;border-radius:50%;background:radial-gradient(#f2d3a6,transparent 70%)}
.logo{font-family:C;font-size:48px;color:#1f1a15}.logo span{color:#c97d1c}
h1{font-family:C;font-size:104px;line-height:1;color:#1f1a15;margin-top:34px;max-width:900px;position:relative}
h1 em{font-family:CI;font-style:normal;color:#c97d1c}
p{font-size:30px;color:#6b6157;margin-top:30px;position:relative}
.bar{position:absolute;left:0;bottom:0;height:14px;width:100%;background:linear-gradient(90deg,#7b4a22,#c97d1c 60%,#2f5d62)}
</style></head><body><div class="logo">Bíblia<span>66</span></div>
<h1>Os <em>66 livros</em> da Bíblia, explicados</h1>
<p>Leia, entenda e estude — da criação à consumação.</p><div class="bar"></div></body></html>`;
const icon = (s) => `<html><head><style>${css}body{width:${s}px;height:${s}px;background:#7b4a22;display:grid;place-items:center;font-family:C;color:#fbf7f1;font-size:${s * 0.5}px}</style></head><body>66</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  const shot = async (html, w, h, out) => {
    await p.setViewportSize({ width: w, height: h });
    const tmp = path.join(require("os").tmpdir(), "b66-img.html");
    fs.writeFileSync(tmp, html);
    await p.goto("file://" + tmp, { waitUntil: "load" });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: out });
  };
  await shot(og, 1200, 630, "public/og.png");
  await shot(icon(192), 192, 192, "public/icon-192.png");
  await shot(icon(512), 512, 512, "public/icon-512.png");
  await shot(icon(180), 180, 180, "public/apple-touch-icon.png");
  await b.close();
  console.log("ok", fs.statSync("public/og.png").size);
})();
