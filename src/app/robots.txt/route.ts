import { abs } from "@/lib/site";

export const dynamic = "force-static";

// Search and AI answer-engine crawlers are explicitly welcome so the business can be cited in AI answers.
const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "CCBot"];

// Content Signals (contentsignals.org): allow search and live AI answers, but not model training.
const contentSignal = "search=yes, ai-input=yes, ai-train=no";

export function GET() {
  const body = [
    "User-Agent: *",
    `Content-Signal: ${contentSignal}`,
    "Allow: /",
    "Disallow: /api/",
    "",
    ...ai.flatMap((ua) => [`User-Agent: ${ua}`, "Allow: /", ""]),
    `Host: ${abs("/")}`,
    `Sitemap: ${abs("/sitemap.xml")}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
