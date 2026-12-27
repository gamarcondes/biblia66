import base from "../../data/mapa-base.json";
export const GET = () => new Response(JSON.stringify(base), { headers: { "Content-Type": "application/json" } });
