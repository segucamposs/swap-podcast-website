/**
 * Exact Spotify / YouTube / Apple Podcasts links for one episode.
 *
 * Resolved from each platform's own data, with no manual step per episode:
 * - Spotify: the RSS <link> redirects to the episode page.
 * - Apple:   the iTunes lookup returns the same GUID as the RSS feed.
 * - YouTube: the channel's long-form uploads, matched by guest + publish date.
 *
 * Matching is per episode, not per guest slug, because guests come back
 * (Toto Artuso is both #16 and #46). If a platform can't be resolved, its link
 * falls back to the show page, so a button is never dead.
 */
import { unstable_cache } from "next/cache";
import { isReturningGuest } from "./feed";
import type { Episode } from "./types";

const SHOW_LINKS = {
  spotify: "https://open.spotify.com/show/1t25iC8KdPXDZ9BUr1KgxY",
  youtube: "https://www.youtube.com/@SwapPodcast",
  apple: "https://podcasts.apple.com/ar/podcast/swap-podcast/id1830727081",
};

const APPLE_LOOKUP_URL =
  "https://itunes.apple.com/lookup?id=1830727081&entity=podcastEpisode&limit=200&country=ar";

// "UULF" + channel ID (without "UC") = the channel's long-form uploads, no Shorts.
const YT_LONG_FORM_PLAYLIST = "UULFXu0Hjf9PLzy-WgoeeMteOQ";

// Past episodes the guest + date match can't find (solo episodes, videos published
// weeks apart) or that the daily sync stored wrong (#33). Keyed by episode number.
// New episodes don't need an entry.
const KNOWN_YOUTUBE_IDS: Record<number, string> = {
  1: "6NLEDlGGIrQ",
  2: "xPeGRGyf7T0",
  3: "6HWhMJamMk0",
  4: "KkjKtbVt0Hw",
  5: "1U7QLkGpPMk",
  6: "R6n8XKSGQkk",
  7: "GAdSy8eCu3o",
  8: "D2AeJUHcdLk",
  9: "UsDBBh1AUeU",
  10: "YMpWIlvRNmw",
  11: "2k1muTrDL3o",
  12: "ZyQd6BV-_W4",
  13: "zoJrVGW8eRE",
  16: "rx58IQkR2MM",
  17: "l5lppJtjhQc",
  18: "-uPHyPr1NUk",
  19: "J5mHeNPeWco",
  33: "itLlQvFSGb4",
};

const REVALIDATE_SECONDS = 300;
const TIMEOUT_MS = 6000;
// The video and the audio go up around the same time, not always the same day.
const MAX_YT_GAP_MS = 4 * 24 * 60 * 60 * 1000;

export type PlatformLinks = { spotify: string; youtube: string; apple: string };

/** One slow answer must not turn an exact link into the generic one, so retry. */
async function get(url: string, attempts = 3): Promise<Response> {
  try {
    return await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    if (attempts <= 1) throw err;
    return get(url, attempts - 1);
  }
}

function normalise(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .trim();
}

// ─── Spotify ─────────────────────────────────────────────────────────────────

// An episode's Spotify URL never changes, so it's looked up once and kept.
// It throws when there's no match because errors aren't cached.
const findSpotifyUrl = unstable_cache(
  async (pageUrl: string): Promise<string> => {
    const res = await get(pageUrl);
    const url = res.url.match(/^https:\/\/open\.spotify\.com\/episode\/[A-Za-z0-9]+/)?.[0];
    if (!url) throw new Error(`${pageUrl} led to ${res.url}`);
    return url;
  },
  ["spotify-episode-url"],
  { revalidate: false }
);

async function resolveSpotify(episode: Episode): Promise<string | null> {
  try {
    if (episode.pageUrl) return await findSpotifyUrl(episode.pageUrl);
  } catch (err) {
    console.error(`[platform-links] Spotify lookup failed for #${episode.episodeNumber}:`, err);
  }
  // Use the link the daily sync stored.
  return (await isReturningGuest(episode.slug)) ? null : episode.spotifyUrl;
}

// ─── Apple Podcasts ──────────────────────────────────────────────────────────

async function resolveApple(episode: Episode): Promise<string | null> {
  const res = await get(APPLE_LOOKUP_URL);
  if (!res.ok) return null;
  const data: { results?: { episodeGuid?: string; trackViewUrl?: string }[] } = await res.json();
  return data.results?.find((r) => r.episodeGuid === episode.id)?.trackViewUrl ?? null;
}

// ─── YouTube ─────────────────────────────────────────────────────────────────

type Video = { id: string; title: string; publishedAt: string };

/** Whole channel history through the Data API. Null if there's no key or it fails. */
async function getVideosFromApi(): Promise<Video[] | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;

  const videos: Video[] = [];
  let pageToken = "";
  for (let page = 0; page < 10; page++) {
    const res = await get(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${YT_LONG_FORM_PLAYLIST}&key=${key}${pageToken && `&pageToken=${pageToken}`}`
    );
    if (!res.ok) {
      console.error(`[platform-links] YouTube API returned ${res.status}`);
      return null;
    }
    const data: {
      nextPageToken?: string;
      items?: {
        snippet: { title: string };
        contentDetails: { videoId: string; videoPublishedAt?: string };
      }[];
    } = await res.json();
    for (const { snippet, contentDetails } of data.items ?? []) {
      videos.push({
        id: contentDetails.videoId,
        title: snippet.title,
        publishedAt: contentDetails.videoPublishedAt ?? "",
      });
    }
    if (!data.nextPageToken) break;
    pageToken = data.nextPageToken;
  }
  return videos;
}

/** Latest 15 videos from the public feed, no key needed. */
async function getVideosFromFeed(): Promise<Video[]> {
  const res = await get(
    `https://www.youtube.com/feeds/videos.xml?playlist_id=${YT_LONG_FORM_PLAYLIST}`
  );
  if (!res.ok) return [];
  const xml = await res.text();
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => ({
    id: entry.match(/<yt:videoId>([^<]+)/)?.[1] ?? "",
    title: entry.match(/<title>([^<]+)/)?.[1] ?? "",
    publishedAt: entry.match(/<published>([^<]+)/)?.[1] ?? "",
  }));
}

async function resolveYouTube(episode: Episode): Promise<string | null> {
  const known = KNOWN_YOUTUBE_IDS[episode.episodeNumber];
  if (known) return `https://www.youtube.com/watch?v=${known}`;

  const guest = normalise(episode.guest);
  if (!guest) return null;

  const videos = (await getVideosFromApi().catch(() => null)) ?? (await getVideosFromFeed());
  const released = new Date(episode.publishedAt).getTime();
  const [match] = videos
    .filter((v) => v.id && normalise(v.title).includes(guest))
    .map((v) => ({ id: v.id, gap: Math.abs(new Date(v.publishedAt).getTime() - released) }))
    .filter((v) => v.gap <= MAX_YT_GAP_MS)
    .sort((a, b) => a.gap - b.gap);

  if (match) return `https://www.youtube.com/watch?v=${match.id}`;

  // Too old for the public feed: use the link the daily sync stored.
  return (await isReturningGuest(episode.slug)) ? null : episode.youtubeUrl;
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function getPlatformLinks(episode: Episode): Promise<PlatformLinks> {
  const safe = (platform: string, link: Promise<string | null>) =>
    link.catch((err) => {
      console.error(`[platform-links] ${platform} failed for #${episode.episodeNumber}:`, err);
      return null;
    });

  const [spotify, youtube, apple] = await Promise.all([
    safe("Spotify", resolveSpotify(episode)),
    safe("YouTube", resolveYouTube(episode)),
    safe("Apple", resolveApple(episode)),
  ]);

  return {
    spotify: spotify ?? SHOW_LINKS.spotify,
    youtube: youtube ?? SHOW_LINKS.youtube,
    apple: apple ?? SHOW_LINKS.apple,
  };
}
