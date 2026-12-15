// Vercel Routing Middleware. It runs before the static files are served and
// answers requests that ask for Markdown (Accept: text/markdown) with the
// Markdown copy of the page. Browsers never ask for it, so they get the HTML.
import { next } from "@vercel/functions";
import { links } from "./src/data/links.js";
import { pages } from "./src/data/routes.js";
import { aboutMarkdown, homeMarkdown, notFoundMarkdown } from "./src/lib/markdown.js";

export const config = {
  // Page addresses only: anything with a file extension is a static file.
  matcher: ["/((?!.*\\.).*)"],
};

const site = new URL(`https://${links.site}`);
const trim = (path: string) => path.replace(/\/+$/, "") || "/";

const copies: Record<string, { body: (site: URL) => string; canonical: string }> = {
  "/": { body: homeMarkdown, canonical: "/" },
  "/about": { body: aboutMarkdown, canonical: "/about/" },
};
const htmlOnly = new Set(pages.map(trim).filter((path) => !(path in copies)));

/** The q value the Accept header gives a media type, or 0 when it is absent. */
function quality(accept: string, type: string) {
  for (const part of accept.split(",")) {
    const [name, ...params] = part.split(";").map((s) => s.trim().toLowerCase());
    if (name !== type) continue;
    const q = params.find((p) => p.startsWith("q="));
    const value = q ? Number.parseFloat(q.slice(2)) : 1;
    return Number.isNaN(value) ? 1 : value;
  }
  return 0;
}

export function wantsMarkdown(accept: string | null) {
  if (!accept) return false;
  const markdown = quality(accept, "text/markdown");
  return markdown > 0 && markdown >= quality(accept, "text/html");
}

function markdown(request: Request, body: string, status: number, canonical?: string) {
  const headers = new Headers({ "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" });
  if (canonical) headers.set("Link", `<${new URL(canonical, site).href}>; rel="canonical"`);
  return new Response(request.method === "HEAD" ? null : body, { status, headers });
}

export default function middleware(request: Request) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  // The HTML varies by Accept too, so caches keep the two apart.
  const html = () => next({ headers: { Vary: "Accept" } });
  if (!wantsMarkdown(request.headers.get("accept"))) return html();

  const path = trim(new URL(request.url).pathname);
  const copy = copies[path];
  if (copy) return markdown(request, copy.body(site), 200, copy.canonical);
  // Case studies and writing have no Markdown copy yet.
  if (htmlOnly.has(path) || path === "/writing" || path.startsWith("/writing/")) return html();
  return markdown(request, notFoundMarkdown(site), 404);
}
