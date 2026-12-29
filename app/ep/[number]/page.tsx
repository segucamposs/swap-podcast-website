import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import LinkPage from "@/components/links/LinkPage";
import { getEpisodeByNumber, getLatestEpisode } from "@/lib/episodes/feed";
import { getPlatformLinks } from "@/lib/episodes/platform-links";

// Landing page for Instagram stories: swapodcast.com/ep/47 → pick your platform.
export const revalidate = 300;

interface Props {
  params: Promise<{ number: string }>;
}

function parseNumber(value: string): number | null {
  return /^\d{1,4}$/.test(value) ? Number(value) : null;
}

export async function generateStaticParams() {
  const latest = await getLatestEpisode();
  return latest ? [{ number: String(latest.episodeNumber) }] : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const number = parseNumber((await params).number);
  const episode = number === null ? undefined : await getEpisodeByNumber(number);
  if (!episode) return { title: "Episodio no encontrado" };

  const title = episode.guest ? `${episode.title} | ${episode.guest}` : episode.title;
  const description = "Elegí dónde escucharlo: Spotify, YouTube o Apple Podcasts.";
  return {
    title,
    description,
    // /episodes/[slug] is the page for search engines; this one is for social links.
    robots: { index: false },
    openGraph: {
      title,
      description,
      images: episode.artworkUrl ? [episode.artworkUrl] : [],
    },
  };
}

export default async function EpisodeLinkPage({ params }: Props) {
  const number = parseNumber((await params).number);
  if (number === null) notFound();

  const episode = await getEpisodeByNumber(number);
  if (!episode) {
    // A story can go up minutes before the feed has the episode: never a dead end.
    const latest = await getLatestEpisode();
    if (latest && number > latest.episodeNumber) redirect("/redes");
    notFound();
  }

  const links = await getPlatformLinks(episode);

  return <LinkPage episode={episode} links={links} />;
}
