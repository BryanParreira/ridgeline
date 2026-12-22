import { NextResponse, type NextRequest } from "next/server";

// Agents that send `Accept: text/markdown` get the Markdown alternate of the page.
export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  if (req.method === "GET" && accept.includes("text/markdown")) {
    const url = req.nextUrl.clone();
    url.pathname = "/md" + (url.pathname === "/" ? "" : url.pathname);
    return NextResponse.rewrite(url);
  }
  const res = NextResponse.next();
  res.headers.append("Vary", "Accept");
  return res;
}

export const config = { matcher: ["/((?!api|md|_next|brand|images|vendor|.*\\..*).*)"] };
