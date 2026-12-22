import { htmlToMarkdown } from "@/lib/htmlToMarkdown";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

// Markdown alternate of any page: /md/<path>. Also served for `Accept: text/markdown` via middleware.
export async function GET(_req: Request, ctx: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await ctx.params;
  const path = "/" + slug.map(encodeURIComponent).join("/");
  const res = await fetch(SITE_URL + path, { headers: { Accept: "text/html" }, cache: "no-store" });
  if (!res.ok) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/markdown; charset=utf-8" } });
  const md = htmlToMarkdown(await res.text(), SITE_URL + (path === "/" ? "" : path));
  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept", "Cache-Control": "public, max-age=300", "x-markdown-tokens": String(Math.ceil(md.length / 4)) },
  });
}
