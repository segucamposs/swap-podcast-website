import Image from "next/image";

const LINKS = [
  {
    platform: "Instagram",
    handle: "@swapodcast",
    href: "https://instagram.com/swapodcast",
    icon: "/icons/instagram.png",
  },
  {
    platform: "TikTok",
    handle: "@swappodcast",
    href: "https://tiktok.com/@swappodcast",
    icon: "/icons/tiktok.png",
  },
  {
    platform: "Spotify",
    handle: "SWAP Podcast",
    href: "https://open.spotify.com/show/1t25iC8KdPXDZ9BUr1KgxY",
    icon: "/icons/spotify.png",
  },
  {
    platform: "YouTube",
    handle: "@SwapPodcast",
    href: "https://youtube.com/@SwapPodcast",
    icon: "/icons/youtube.png",
  },
  {
    platform: "Apple Podcasts",
    handle: "SWAP Podcast",
    href: "https://podcasts.apple.com/ar/podcast/swap-podcast/id1830727081",
    icon: "/icons/apple-podcasts.png",
  },
];

export default function SocialLinks() {
  return (
    <ul role="list" className="border-b border-white/15">
      {LINKS.map(({ platform, handle, href, icon }) => (
        <li key={platform} className="border-t border-white/15">
          <a
            href={href}
            className="flex h-15 items-center gap-3.5 text-lg font-semibold text-white transition-colors duration-100 hover:bg-white/8 active:bg-white/12"
          >
            <Image
              src={icon}
              alt=""
              width={28}
              height={28}
              // TikTok's icon is black: on a white tile it stays visible.
              className={`size-7 object-contain ${platform === "TikTok" ? "rounded-md bg-white p-1" : ""}`}
            />
            {platform}
            <span className="ml-auto text-base font-medium text-brand-gray">{handle}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
