// Leitura em voz alta com a voz do próprio aparelho (sem servidor e sem custo).
type Opcoes = {
  textos: string[];
  aoMudar: (v: number, tocando: boolean) => void;
  aoFim: () => void;
  aoErro: (msg: string) => void;
};
const synth = typeof speechSynthesis === "undefined" ? null : speechSynthesis;
export const temVoz = !!synth && typeof SpeechSynthesisUtterance !== "undefined";
synth?.getVoices(); // alguns navegadores só carregam a lista depois do primeiro pedido

function voz() {
  const pt = synth!.getVoices().filter((v) => /^pt/i.test(v.lang));
  const nota = (v: SpeechSynthesisVoice) =>
    (/br/i.test(v.lang) ? 4 : 0) + (/enhanced|premium|natural|neural|aprimorad/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
  return pt.sort((a, b) => nota(b) - nota(a))[0];
}
// Palavras em maiúsculas (SENHOR) podem ser soletradas por algumas vozes.
const falar = (t: string) => t.replace(/\p{Lu}{2,}/gu, (m) => m[0] + m.slice(1).toLowerCase()).replace(/[()“”"]/g, " ");

export function criarLeitor(o: Opcoes) {
  let v = 0, tocando = false, vez = 0, ritmo = 1;
  let atual: SpeechSynthesisUtterance | null = null; // referência viva: sem ela o Chrome pode perder o "onend"
  let espera: number | undefined;
  let tela: { release(): Promise<void> } | null = null;

  async function manterTela(on: boolean) {
    try {
      if (on && !tela) {
        const t = await (navigator as any).wakeLock?.request("screen");
        if (!t) return;
        if (tocando) tela = t; else await t.release();
      } else if (!on && tela) { const t = tela; tela = null; await t.release(); }
    } catch {}
  }
  function parar() {
    vez++; tocando = false; atual = null;
    clearTimeout(espera);
    synth!.cancel();
    manterTela(false);
  }
  function falhar(msg: string) { parar(); o.aoMudar(v, false); o.aoErro(msg); }

  function tocar(n = v) {
    const escolhida = voz();
    if (!escolhida && synth!.getVoices().length) return falhar("Este aparelho não tem voz em português instalada.");
    v = Math.max(0, Math.min(o.textos.length - 1, n));
    // Alguns versículos vêm vazios ou só com "—", porque a tradução juntou ou omitiu o texto.
    while (v + 1 < o.textos.length && !/\p{L}/u.test(o.textos[v])) v++;
    const minha = ++vez;
    clearTimeout(espera);
    if (synth!.speaking || synth!.pending) synth!.cancel();
    const u = (atual = new SpeechSynthesisUtterance(falar(o.textos[v])));
    u.lang = escolhida?.lang ?? "pt-BR";
    if (escolhida) u.voice = escolhida;
    u.rate = ritmo;
    u.onstart = () => clearTimeout(espera);
    u.onend = () => {
      if (minha !== vez) return;
      if (v + 1 < o.textos.length) return tocar(v + 1);
      parar(); v = 0; o.aoFim();
    };
    u.onerror = (e) => {
      if (minha !== vez || e.error === "canceled" || e.error === "interrupted") return;
      falhar("Não foi possível ler em voz alta neste aparelho.");
    };
    tocando = true;
    o.aoMudar(v, true);
    synth!.speak(u);
    espera = window.setTimeout(() => { if (minha === vez) falhar("A voz não respondeu. Toque em ouvir de novo."); }, 6000);
    manterTela(true);
  }
  // Pausar cancela e retomar recomeça o versículo: pause() não funciona bem no Android.
  const pausar = () => { parar(); o.aoMudar(v, false); };
  addEventListener("pagehide", () => synth!.cancel());
  return {
    tocar, pausar, parar,
    alternar: () => (tocando ? pausar() : tocar()),
    pular: (d: number) => {
      do v = Math.max(0, Math.min(o.textos.length - 1, v + d)); while (v > 0 && v < o.textos.length - 1 && !/\p{L}/u.test(o.textos[v]));
      if (tocando) tocar(v); else o.aoMudar(v, false);
    },
    ritmo: (r: number) => { ritmo = r; if (tocando) tocar(v); },
  };
}
