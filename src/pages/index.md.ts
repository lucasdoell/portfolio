import type { APIContext } from "astro";
import { homeMarkdown } from "../lib/markdown";

export const GET = (context: APIContext) =>
  new Response(homeMarkdown(context.site!), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
