// import { NextResponse } from "next/server";

export const runtime = "edge";

const  GET = async () => {
  return Response.json({ status: "ok" });
}

export { GET };