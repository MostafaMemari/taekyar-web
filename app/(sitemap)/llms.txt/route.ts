import { buildLlmsTxt } from "@/lib/seo/llms-txt";

export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const text = await buildLlmsTxt();

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" } });
}
