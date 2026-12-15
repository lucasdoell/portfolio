import type { APIContext } from "astro";
import { llmsTxt } from "../lib/markdown";

export const GET = (context: APIContext) =>
  new Response(llmsTxt(context.site!), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
