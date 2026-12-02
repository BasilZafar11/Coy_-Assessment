import { getDiscoveryStore, SwipeError } from "../../server/discovery.ts";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send a valid JSON body." }, { status: 400 });
  }

  const { profileId, direction } = body ?? {};
  if (typeof profileId !== "string" || !profileId || (direction !== "like" && direction !== "pass")) {
    return Response.json(
      { error: "Provide a profileId and a direction of like or pass." },
      { status: 400 },
    );
  }

  try {
    return Response.json(getDiscoveryStore().swipe(profileId, direction));
  } catch (error) {
    if (error instanceof SwipeError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }
}
