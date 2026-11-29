import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const runtime = "nodejs";

export async function GET() {
  // Only a fixed, checked-in file is read. Query strings are parsed in the
  // browser and never interpolated into an HTML response on the server.
  const html = await readFile(path.join(process.cwd(), "src/content/sharelog/f.html"), "utf8");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
