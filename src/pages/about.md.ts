import type { APIContext } from "astro";
import { aboutMarkdown } from "../lib/markdown";

export const GET = (context: APIContext) =>
  new Response(aboutMarkdown(context.site!), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
