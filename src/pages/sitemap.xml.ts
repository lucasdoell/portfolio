import type { APIContext } from "astro";
import { pages } from "../data/routes";
import { getPosts } from "../lib/posts";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  // Writing joins the sitemap once there is a post to read.
  const paths = [...pages, ...(posts.length > 0 ? ["/writing/", ...posts.map((p) => `/writing/${p.id}/`)] : [])];
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, context.site!).href}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
