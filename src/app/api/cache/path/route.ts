import { env } from "app/app/config/env";
import { revalidatePath } from "next/cache";

const POST = async (req: Request) => {
  const body = await req.json();
  const { path, token } = body;

  if (!path || !token) {
    return new Response(JSON.stringify({ message: "Path and token are required" }), { status: 400 });
  }

  if (token !== env.CACHE_TOKEN) {
    return new Response(JSON.stringify({ message: "Invalid path" }), { status: 403 });
  }

  revalidatePath(path);
  return Response.json({ success: true })
}

export { POST };