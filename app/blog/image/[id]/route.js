import { onePost } from "@/lib/server-posts";
export async function GET(_, { params }) {
  const p = await onePost(params.id);
  const m = p?.image?.match(/^data:(image\/[\w+.-]+);base64,(.*)$/);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m[2], "base64"), { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
