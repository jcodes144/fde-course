import { connection } from "next/server";

import { config } from "@/lib/config";

export async function GET() {
  // Answer each request live instead of serving a response built at deploy
  // time, so the check fails when the server does.
  await connection();
  return Response.json(
    { status: "ok", commit: config.commit },
    { headers: { "Cache-Control": "no-store" } },
  );
}
