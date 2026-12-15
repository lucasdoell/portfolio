// Serves the repository's DESIGN.md at /design.md, so there is one copy of it.
import design from "../../DESIGN.md?raw";

export const GET = () => new Response(design, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
