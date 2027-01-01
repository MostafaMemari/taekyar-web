import { DASTKHAT_VARIABLE_WOFF2_BASE64 } from "@/lib/fonts/dastkhat-variable";

export const dynamic = "force-static";

export function GET() {
  return new Response(Buffer.from(DASTKHAT_VARIABLE_WOFF2_BASE64, "base64"), {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "font/woff2",
    },
  });
}
