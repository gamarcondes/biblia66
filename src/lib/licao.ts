// Progresso da lição diária, guardado só neste aparelho.
import { store } from "./toast";

type Cartao = { b: number; due: string | null };
type Estado = { feitas: Record<string, string>; cartoes: Record<string, Cartao>; dias: string[] };
export type Pergunta = { id: string; q: string; o: string[]; certa: number; e: string; ref: string };

const KEY = "b66:licao";
const INTERVALOS = [1, 3, 7, 21]; // dias até a pergunta voltar
export const TOTAL = 30;

export const dia = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const daqui = (n: number) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() + n); return dia(d); };

export function ler(): Estado {
  const e = store.get<Partial<Estado> | null>(KEY, null);
  return { feitas: e?.feitas ?? {}, cartoes: e?.cartoes ?? {}, dias: e?.dias ?? [] };
}
function registrarDia(e: Estado) { if (!e.dias.includes(dia())) e.dias = [...e.dias, dia()].slice(-60); }

export function concluir(n: number, ids: string[]) {
  const e = ler();
  e.feitas[n] ??= dia();
  ids.forEach((id) => (e.cartoes[id] ??= { b: 0, due: daqui(INTERVALOS[0]) }));
  registrarDia(e);
  store.set(KEY, e);
}
/** Acertou: a pergunta volta mais tarde. Errou: volta amanhã. */
export function responder(id: string, certo: boolean) {
  const e = ler();
  const b = certo ? (e.cartoes[id]?.b ?? 0) + 1 : 0;
  e.cartoes[id] = { b, due: b < INTERVALOS.length ? daqui(INTERVALOS[b]) : null };
  registrarDia(e);
  store.set(KEY, e);
}
export const devidas = (e = ler()) =>
  Object.entries(e.cartoes).filter(([, c]) => c.due && c.due <= dia()).sort((a, b) => (a[1].due! < b[1].due! ? -1 : 1)).map(([id]) => id);
export function proxima(e = ler()) { for (let n = 1; n <= TOTAL; n++) if (!e.feitas[n]) return n; return 0; }
export const feitaHoje = (e = ler()) => Object.values(e.feitas).includes(dia());

/** Segunda a domingo da semana atual. */
export function semana(e = ler()) {
  const hoje = new Date(); hoje.setHours(12);
  const inicio = new Date(hoje); inicio.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7));
  return ["S", "T", "Q", "Q", "S", "S", "D"].map((letra, i) => {
    const d = new Date(inicio); d.setDate(inicio.getDate() + i);
    return { letra, feito: e.dias.includes(dia(d)), hoje: dia(d) === dia(hoje) };
  });
}
export function pintarSemana(el: HTMLElement) {
  const s = semana(), n = s.filter((x) => x.feito).length;
  el.innerHTML = `<span class="lc-dots" aria-hidden="true">${s.map((x) => `<i class="${x.feito ? "on" : ""}${x.hoje ? " now" : ""}">${x.letra}</i>`).join("")}</span><span>${n === 0 ? "Sua semana começa quando você quiser." : n === 1 ? "1 dia nesta semana" : `${n} dias nesta semana`}</span>`;
}

/** Liga uma pergunta já desenhada na página. */
export function ligar(box: HTMLElement, certa: number, explica: string, feito: (certo: boolean) => void) {
  const btns = [...box.querySelectorAll<HTMLButtonElement>(".lc-opts button")];
  const fb = box.querySelector<HTMLElement>(".lc-fb")!;
  btns.forEach((b, i) => b.addEventListener("click", () => {
    btns.forEach((x, k) => { x.disabled = true; if (k === certa) x.classList.add("ok"); });
    const certo = i === certa;
    if (!certo) b.classList.add("bad");
    fb.textContent = `${certo ? "Isso mesmo." : `A resposta é “${btns[certa].textContent!.replace(/^“|”$/g, "")}”.`} ${explica}`;
    feito(certo);
  }));
}
export async function carregar(ids: string[]): Promise<Pergunta[]> {
  const todas: Record<string, Pergunta> = await (await fetch("/dados/licoes.json")).json();
  return ids.map((id) => todas[id]).filter(Boolean);
}
export function montar(p: Pergunta, rotulo: string) {
  const s = document.createElement("section");
  s.className = "lc-step";
  s.innerHTML = `<p class="eyebrow"></p><h2 tabindex="-1"></h2><div class="lc-opts"></div><p class="lc-fb" aria-live="polite"></p><button type="button" class="btn btn-primary btn-lg lc-next" disabled>Continuar</button>`;
  s.querySelector(".eyebrow")!.textContent = `${rotulo} · ${p.ref}`;
  s.querySelector("h2")!.textContent = p.q;
  p.o.forEach((t) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; s.querySelector(".lc-opts")!.append(b); });
  ligar(s, p.certa, p.e, (certo) => { responder(p.id, certo); s.querySelector<HTMLButtonElement>(".lc-next")!.disabled = false; });
  return s;
}
/** Mostra um passo por vez e avança pelos botões “Continuar”. */
export function tocar(root: HTMLElement, aoMostrar?: (el: HTMLElement, i: number, total: number) => void) {
  const steps = () => [...root.querySelectorAll<HTMLElement>(".lc-step")];
  const show = (i: number, focar = true) => {
    const all = steps();
    all.forEach((s, k) => s.classList.toggle("on", k === i));
    if (focar) { all[i].querySelector<HTMLElement>("h2")?.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }
    aoMostrar?.(all[i], i, all.length);
  };
  root.addEventListener("click", (ev) => {
    if (!(ev.target as HTMLElement).closest(".lc-next")) return;
    const all = steps(), i = all.findIndex((s) => s.classList.contains("on"));
    if (i + 1 < all.length) show(i + 1);
  });
  show(0, false);
}
