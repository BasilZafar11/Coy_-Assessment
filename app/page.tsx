import { getDiscoveryStore } from "../server/discovery";
import { DiscoverApp } from "./components/DiscoverApp";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function Page() {
  const store = getDiscoveryStore();
  return <DiscoverApp initialProfiles={store.getFeed()} initialMatches={store.getMatches()}/>;
}
