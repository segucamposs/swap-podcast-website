import type { Metadata } from "next";
import LinkPage from "@/components/links/LinkPage";
import { getLatestEpisode } from "@/lib/episodes/feed";
import { getPlatformLinks } from "@/lib/episodes/platform-links";

// Link in bio: the latest episode comes from the RSS feed, no manual update.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "SWAP Podcast — Redes",
  description: "Encontranos en todas nuestras redes sociales.",
};

export default async function RedesPage() {
  const latest = await getLatestEpisode();
  const links = latest && (await getPlatformLinks(latest));

  return <LinkPage episode={latest} links={links} label="Último episodio" />;
}
