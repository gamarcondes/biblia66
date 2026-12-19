import type { APIRoute } from "astro";
import bible from "../../data/biblia-livre.json";
import { BOOKS } from "../../data/books";

// Arquivo estático usado pela busca, carregado só quando a pessoa pesquisa.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ b: BOOKS.map((b) => [b.slug, b.name, b.testament]), t: bible }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
