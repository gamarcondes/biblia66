export type Estudo = {
  resumo: string;
  contexto: string;
  cronologia: string;
  secoes: { ref: string; titulo: string; texto: string }[];
  palavras: { termo: string; original: string; lingua: string; significado: string }[];
  cristo: string;
  conexoes: { ref: string; texto: string }[];
  debate?: string;
  reflexao: string[];
};
const files = import.meta.glob<Estudo>("./estudos/*/*.json", { eager: true, import: "default" });
export function getEstudo(slug: string, ch: number): Estudo | undefined {
  return files[`./estudos/${slug}/${ch}.json`];
}
