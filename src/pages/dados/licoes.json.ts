import type { APIRoute } from "astro";
import { LICOES } from "../../data/licoes";
// Perguntas para a revisão, carregadas só quando há algo a revisar.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(Object.fromEntries(LICOES.flatMap((l) => l.perguntas.map((p) => [p.id, { ...p, ref: l.ref }])))), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
