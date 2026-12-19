import { BOOKS } from "./books";
import bible from "./biblia-livre.json";

const text = bible as string[][][];
export type PlanDay = { day: number; items: { slug: string; ch: number }[]; label: string };

/** Divide os 1.189 capítulos em 365 dias, equilibrando pelo tamanho (nº de versículos). */
export function buildPlan(days = 365): PlanDay[] {
  const all = BOOKS.flatMap((b) => text[b.index].map((vs, i) => ({ slug: b.slug, name: b.name, ch: i + 1, w: vs.length })));
  const total = all.reduce((n, c) => n + c.w, 0);
  const plan: PlanDay[] = [];
  let acc = 0, idx = 0;
  for (let d = 1; d <= days; d++) {
    const target = (total * d) / days;
    const items: typeof all = [];
    while (idx < all.length && (items.length === 0 || acc + all[idx].w / 2 <= target || d === days)) {
      acc += all[idx].w; items.push(all[idx]); idx++;
    }
    plan.push({ day: d, items: items.map(({ slug, ch }) => ({ slug, ch })), label: label(items) });
  }
  return plan;
}
function label(items: { name: string; ch: number }[]) {
  if (!items.length) return "Revisão";
  const parts: string[] = [];
  let i = 0;
  while (i < items.length) {
    let j = i;
    while (j + 1 < items.length && items[j + 1].name === items[i].name && items[j + 1].ch === items[j].ch + 1) j++;
    parts.push(i === j ? `${items[i].name} ${items[i].ch}` : `${items[i].name} ${items[i].ch}–${items[j].ch}`);
    i = j + 1;
  }
  return parts.join("; ");
}
