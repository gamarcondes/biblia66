// Onde a palavra do estudo aparece no texto, quando a Bíblia Livre usa outro termo.
// Formato: capítulo | termo do estudo (início basta) | versículo | palavras no texto
const TABELA = `
genesis/2|homem / terra|7|homem
genesis/2|fôlego|7|sopro de vida
genesis/2|ajudadora|18|ajuda idônea
genesis/2|lavrar|15|lavrasse e o guardasse
genesis/3|semente|15|descendência
genesis/4|jaz|7|está à porta
genesis/4|guardador|9|guarda
genesis/5|andou|24|Caminhou
genesis/5|tomou|24|levou
genesis/6|nefilins|4|gigantes
genesis/6|graça|8|favor
genesis/6|concerto|18|pacto
genesis/7|janelas|11|comportas dos céus
genesis/8|suave|21|cheiro suave
genesis/9|concerto|16|pacto perpétuo
genesis/12|sai-te|1|Vai-te
genesis/12|Neguebe|9|Sul
genesis/13|contenda|8|briga
genesis/15|imputado|6|contou-lhe
genesis/15|fez um|18|fez o SENHOR um pacto
genesis/16|ouviu|11|ouviu
genesis/16|Deus que|13|que me vê
genesis/17|perfeito|1|íntegro
genesis/19|se demorava|16|demorando-se
genesis/19|misericordioso|16|misericórdia do SENHOR
genesis/21|zombando|9|ridicularizava
genesis/23|estrangeiro|4|Peregrino e estrangeiro
genesis/23|siclo|15|siclos
genesis/24|beneficência|12|misericórdia
genesis/24|meditar|63|orar
genesis/25|congregado|8|unido a seu povo
genesis/26|cem|12|cem por um
genesis/27|sutileza|35|engano
genesis/27|suplantou|36|enganou
genesis/29|desprezada|31|mal-amada
genesis/30|abençoou|27|abençoou por tua causa
genesis/33|graciosamente|5|deu
genesis/33|minha bênção|11|minha dádiva
genesis/33|em paz|18|são
genesis/34|humilhou|2|desonrou
genesis/34|doidice|7|depravação
genesis/34|cheirar|30|fazer-me detestável
genesis/35|deuses|2|deuses alheios
genesis/36|chefes|15|duques
genesis/37|túnica|3|roupa de diversas cores
genesis/37|sonhador|19|sonhador
genesis/37|cova|24|cisterna
genesis/37|eunuco|36|oficial
genesis/38|dever|8|casa-te com ela
genesis/38|prostituta|21|prostituta
genesis/39|o SENHOR|2|o SENHOR foi com
genesis/39|maldade|9|grande mal
genesis/39|benignidade|21|misericórdia
genesis/40|levantará|13|levantar a cabeça
genesis/40|lembra|14|Lembra-te, pois, de mim
genesis/40|roubado|15|furtado fui
genesis/41|Zafenate|45|Zefenate-Paneia
genesis/42|culpados|21|pecamos
genesis/42|sepultura|38|mundo dos mortos
genesis/43|desfilhado|14|privado de meus filhos
genesis/43|Paz|23|Paz a vós
genesis/43|comovido|30|comoveram suas entranhas
genesis/44|adivinha|5|adivinhar
genesis/44|iniquidade|16|maldade
genesis/44|em lugar|33|pelo jovem
genesis/45|conservação|5|preservação de vida
genesis/45|grande|7|grande salvamento
genesis/46|abominação|34|abominam
genesis/47|peregrinações|9|peregrinação
genesis/47|a vida|25|A vida nos deste
genesis/48|sustentou|15|mantém
genesis/48|Anjo|16|Anjo que me liberta
genesis/48|cruzou|14|colocando assim suas mãos
genesis/48|porção|22|parte
genesis/49|derradeiros|1|últimos dias
genesis/49|Pastor|24|o Pastor, e a Pedra de Israel
genesis/50|embalsamar|2|embalsamassem
genesis/50|tornou|20|encaminhou para o bem
exodo/5|Senhor|22|Senhor, por que
exodo/12|levedura|19|levedura
exodo/19|trombeta|16|trombeta
exodo/21|resgate|30|resgate
exodo/38|bases|27|bases do santuário
exodo/40|testemunho|20|testemunho
atos/13|Paulo|9|Paulo
joao/1|Verbo|1|Palavra
joao/1|graça|14|graça e de verdade
joao/1|Pedro|42|Cefas
joao/3|nascer|3|voltar a nascer
joao/4|Eu o sou|26|Eu sou
joao/6|comer|54|come
joao/6|escandalizar|61|ofende
joao/8|escravo|34|servo
joao/10|Dedicação|22|festa da renovação
joao/10|um|30|um
joao/12|atrairei|32|trarei
joao/13|cingiu|4|envolveu
joao/15|permanecer|4|Estai
joao/17|conhecer|3|conheçam
joao/17|santificar|17|Santifica
joao/18|Sou eu|5|Eu sou
joao/18|cálice|11|copo
joao/18|salteador|40|ladrão
joao/19|Eis|5|Eis aqui o homem
joao/20|enviados|21|enviou
lucas/1|cobrirá|35|cobrirá com a sua sombra
lucas/1|Oriente|78|raiar da manhã
lucas/2|guardava|51|guardava todas essas coisas no seu coração
lucas/3|como se|23|como se pensava
lucas/5|pescador|10|pescarás gente
lucas/6|galardão|23|recompensa
lucas/8|perseverança|15|que permanece
lucas/8|assentado|35|sentado aos pés
lucas/9|firme|51|se determinou
lucas/10|ansiosa|41|preocupada
lucas/11|insistência|8|teimosia
lucas/11|rapina|39|roubo
lucas/12|avareza|15|ganância
lucas/13|arrepender|3|arrependerdes
lucas/13|porfiai|24|Trabalhai
lucas/14|hidropisia|2|corpo inchado
lucas/14|aborrecer|26|odiar
lucas/14|renunciar|33|renuncia
lucas/15|dissolutamente|13|de forma irresponsável
lucas/15|caindo|17|pensando consigo mesmo
lucas/16|Mamom|13|riquezas
lucas/17|escândalo|1|ofensas
lucas/18|desfalecer|1|cansar
lucas/19|convém|5|é necessário
lucas/19|visitação|44|visitada
lucas/20|pedra|17|principal da esquina
lucas/21|redenção|28|resgate
lucas/22|aliança|20|Testamento
lucas/22|cirandar|31|peneirar
lucas/22|agonia|44|angústia
lucas/24|vivente|5|vive
lucas/24|ardia|32|ardendo
marcos/1|rasgando|10|abrirem
marcos/2|blasfêmia|7|blasfemando
marcos/4|por si|28|de si mesma
marcos/4|temor|41|muito atemorizados
marcos/5|dorme|39|dormindo
marcos/6|escandalizavam|3|ofenderam-se
marcos/6|admirou|6|admirado
marcos/6|como se|48|queria passar
marcos/7|declarando|19|declarou como limpas
marcos/8|suspirou|12|suspirando profundamente
marcos/8|é necessário|31|era necessário
marcos/9|ajuda|24|Ajuda-me na minha incredulidade
marcos/9|Geena|43|inferno
marcos/11|covil|17|esconderijo de ladrões
marcos/12|Shemá|29|Ouve
marcos/14|pavor|33|apavorado
marcos/14|Eu o sou|62|Eu sou
marcos/14|cálice|36|copo
marcos/15|rasgou|38|rasgou
marcos/16|assombro|8|espanto
mateus/1|origem|1|geração
mateus/2|adorar|11|adoraram
mateus/3|batizar|11|batizo
mateus/3|me comprazo|17|me agrado
mateus/5|bem-aventurados|3|Benditos
mateus/5|manso|5|mansos
mateus/6|pão|11|pão nosso de cada dia
mateus/6|Pai|9|Pai
mateus/7|julgar|1|julgueis
mateus/7|pedi|7|Pedi
mateus/8|bonança|26|grande calmaria
mateus/10|zelote|4|zeloso
mateus/10|simples|16|inofensivos
mateus/11|escandalizar|6|deixar de crer
mateus/11|pequeninos|25|crianças
mateus/12|cana|20|cana esmagada
mateus/14|borda|36|borda de sua roupa
mateus/16|Pedro|18|Pedro
mateus/16|portas|18|portas do mundo dos mortos
mateus/16|negar|24|negue-se
mateus/17|estáter|27|moeda de quatro dracmas
mateus/18|converter|3|converterdes
mateus/18|ganhar|15|ganhaste
mateus/19|uma só|5|uma única carne
mateus/19|dureza|8|dureza dos vossos corações
mateus/19|perfeito|21|completo
mateus/20|olho|15|olho é mau
mateus/21|pedra|42|cabeça da esquina
mateus/22|roupa|11|roupa adequada para a festa
mateus/25|negligente|26|preguiçoso
mateus/25|pequeninos|40|menores dos meus irmãos
mateus/26|aliança|28|testamento
mateus/26|remissão|28|perdão
mateus/27|Eli|46|Eli, Eli, lemá sabactâni
`;
const MAPA: Record<string, [string, number, string][]> = {};
for (const l of TABELA.trim().split("\n")) {
  const [cap, termo, v, texto] = l.split("|");
  (MAPA[cap] ??= []).push([termo, +v, texto]);
}

// Normaliza letra por letra, para os índices valerem também no texto original.
const norm = (s: string) => [...s].map((c) => c.normalize("NFD")[0].toLowerCase()).join("");
const letra = /[\p{L}\p{N}]/u;
function achar(texto: string, alvo: string, de = 0): number {
  for (let i = texto.indexOf(alvo, de); i !== -1; i = texto.indexOf(alvo, i + 1))
    if (!letra.test(texto[i - 1] ?? "") && !letra.test(texto[i + alvo.length] ?? "")) return i;
  return -1;
}

export type Trecho = string | { i: number; t: string };
type Palavra = { termo: string; significado: string };

/** Divide cada versículo em texto comum e palavras que têm explicação no estudo. */
export function ligarPalavras(cap: string, versos: string[], palavras: Palavra[]): Trecho[][] {
  const nv = versos.map(norm);
  const marcas: { ini: number; fim: number; i: number }[][] = versos.map(() => []);
  const por = (v: number, alvo: string, i: number) => {
    for (let ini = achar(nv[v], alvo); ini !== -1; ini = achar(nv[v], alvo, ini + 1)) {
      const fim = ini + alvo.length;
      if (marcas[v].every((m) => fim <= m.ini || ini >= m.fim)) return marcas[v].push({ ini, fim, i }), true;
    }
    return false;
  };
  const usados = new Set<string>();
  palavras.forEach((p, i) => {
    const fixo = MAPA[cap]?.find(([t]) => norm(p.termo).startsWith(norm(t)));
    if (fixo) {
      usados.add(fixo[0]);
      if (!nv[fixo[1] - 1] || !por(fixo[1] - 1, norm(fixo[2]), i)) throw new Error(`Âncora inválida: ${cap} ${fixo.join(" | ")}`);
      return;
    }
    // Sem âncora fixa: procura o termo, primeiro nos versículos citados na explicação.
    const citados = [...p.significado.matchAll(/v\. ?(\d+)/g)].map((m) => +m[1] - 1).filter((v) => v < versos.length);
    const ordem = [...citados, ...versos.keys()];
    p.termo.split("/").some((t) => ordem.some((v) => por(v, norm(t.trim()), i)));
  });
  for (const [t] of MAPA[cap] ?? []) if (!usados.has(t)) throw new Error(`Âncora sem palavra no estudo: ${cap} ${t}`);
  return versos.map((texto, v) => {
    const out: Trecho[] = [];
    let pos = 0;
    for (const m of marcas[v].sort((a, b) => a.ini - b.ini)) {
      if (m.ini > pos) out.push(texto.slice(pos, m.ini));
      out.push({ i: m.i, t: texto.slice(m.ini, m.fim) });
      pos = m.fim;
    }
    if (pos < texto.length) out.push(texto.slice(pos));
    return out;
  });
}
