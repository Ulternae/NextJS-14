import { env } from "app/app/config/env";
import { revalidateTag } from "next/cache";

const POST = async (req: Request) => {
  const body = await req.json();
  const { tag, token } = body;

  if (!tag || !token) {
    return new Response(JSON.stringify({ message: "Tag and token are required" }), { status: 400 });
  }

  if (token !== env.CACHE_TOKEN) {
    return new Response(JSON.stringify({ message: "Invalid token" }), { status: 403 });
  }

  revalidateTag(tag);
  return Response.json({ success: true })
}

export { POST };