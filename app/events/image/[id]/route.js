import { oneEvent } from "@/lib/server-events";
export async function GET(_, { params }) {
  const e = await oneEvent(params.id);
  const m = e?.image?.match(/^data:(image\/[\w+.-]+);base64,(.*)$/);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m[2], "base64"), { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
