import { getDiscoveryStore } from "../../server/discovery.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    { profiles: getDiscoveryStore().getFeed() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
