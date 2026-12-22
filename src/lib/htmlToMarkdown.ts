// Small HTML -> Markdown converter for server-rendered pages (no dependencies).
const entities: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&nbsp;": " ", "&rarr;": "→" };
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|nbsp|rarr|#x27|#39);/g, (m) => entities[m] ?? m);

export function htmlToMarkdown(html: string, base: string): string {
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").trim());
  let h = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? html.match(/<body[\s\S]*<\/body>/)?.[0] ?? html;
  h = h
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|noscript|iframe|button|form)[\s\S]*?<\/\1>/g, "")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_m, href: string, text: string) => {
      const t = text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (!t) return "";
      const url = href.startsWith("/") ? base + href : href;
      return `[${t}](${url})`;
    })
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g, (_m, n: string, t: string) => `\n\n${"#".repeat(Number(n))} ${t.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}\n\n`)
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<\/(p|div|section|ul|ol|tr|article)>/g, "\n\n")
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, " ");
  const body = decode(h)
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return `# ${title || "RidgeLine Roofing"}\n\nSource: ${base}\n\n${body}\n`;
}
