// Liga a cena à página: carrega o 3D depois do conteúdo, acompanha a rolagem, o mouse, o toque e o giroscópio.
import type { PageData } from "./textures";

export function mountRolo(section: HTMLElement) {
  const root = document.documentElement;
  if (!root.classList.contains("rolo-3d")) return;
  const stage = section.querySelector<HTMLElement>(".stage")!;
  const host = section.querySelector<HTMLElement>(".scene")!;
  const data = JSON.parse(section.querySelector("script[type='application/json']")!.textContent!) as PageData;
  const steps = [...section.querySelectorAll<HTMLElement>("[data-from]")].map((el) => ({
    el, from: Number(el.dataset.from), to: Number(el.dataset.to),
  }));
  let rolo: import("./scene").Rolo | undefined;

  // Medidas guardadas: ler o layout a cada quadro atrasa a rolagem.
  let travel = 1, top = 0;
  const measure = () => { travel = section.offsetHeight - stage.offsetHeight; top = parseFloat(getComputedStyle(stage).top) || 0; };
  const progress = () => {
    return Math.min(1, Math.max(0, (top - section.getBoundingClientRect().top) / travel));
  };
  const shown = new Map<HTMLElement, number>();
  const update = () => {
    const p = progress();
    rolo?.setProgress(p);
    for (const { el, from, to } of steps) {
      const fade = 0.045;
      const o = Math.max(0, Math.min(from <= 0 ? 1 : (p - from) / fade, to >= 1 ? 1 : (to - p) / fade, 1));
      if (shown.get(el) === o) continue;
      shown.set(el, o);
      el.style.opacity = String(o);
      el.style.visibility = o > 0.02 ? "visible" : "hidden";
    }
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", () => { measure(); update(); });
  measure();
  update();

  const giveUp = () => { root.classList.remove("rolo-3d"); steps.forEach(({ el }) => el.removeAttribute("style")); removeEventListener("scroll", update); };

  async function load() {
    try {
      const fam = '"Frank Ruhl Libre"';
      const [{ createRolo }] = await Promise.all([
        import("./scene"),
        document.fonts.load(`500 40px ${fam}`, "בראשית"),
        document.fonts.load(`400 40px ${fam}`, "Gênesis"),
        document.fonts.load(`600 40px ${fam}`, "Gênesis"),
      ]);
      const touch = matchMedia("(pointer: coarse)").matches;
      rolo = createRolo(host, data, { lite: touch || innerWidth < 768, onReady: () => section.classList.add("ready") });
      rolo.setProgress(progress());
      interactions(touch);
      new IntersectionObserver(([e]) => rolo!.setVisible(e.isIntersecting)).observe(stage);
      if (import.meta.env.DEV) (window as any).__rolo = rolo;
    } catch (e) {
      console.warn("Hero 3D indisponível:", e);
      giveUp();
    }
  }

  function interactions(touch: boolean) {
    const point = (x: number, y: number) => {
      const r = stage.getBoundingClientRect();
      rolo!.setLight(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2);
    };
    if (!touch) stage.addEventListener("pointermove", (e) => point(e.clientX, e.clientY), { passive: true });
    // No toque a luz acompanha o dedo, sem impedir a rolagem.
    // Só na horizontal: na vertical o dedo já está rolando a página.
    stage.addEventListener("touchmove", (e) => rolo!.setLight((e.touches[0].clientX / innerWidth) * 2 - 1, 0), { passive: true });

    const btn = section.querySelector<HTMLButtonElement>(".tilt")!;
    if (!touch || !("DeviceOrientationEvent" in window)) return;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
      try { if (D.requestPermission && (await D.requestPermission()) !== "granted") { btn.hidden = true; return; } }
      catch { btn.hidden = true; return; }
      let zero: number | null = null;
      addEventListener("deviceorientation", (e) => {
        if (e.gamma == null || e.beta == null) return;
        zero ??= e.beta;
        rolo!.setLight(e.gamma / 25, (zero - e.beta) / 25);
      });
      btn.hidden = true;
    });
  }

  // O texto e a imagem estática vêm primeiro; o 3D espera a página terminar de carregar.
  const start = () => ("requestIdleCallback" in window ? requestIdleCallback(() => load(), { timeout: 1200 }) : setTimeout(load, 200));
  if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
}
