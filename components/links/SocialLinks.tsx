import Image from "next/image";
import Magnetic from "@/components/links/Magnetic";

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
    <ul
      role="list"
      className="border-b border-white/15 desk:-mx-4 desk:flex desk:justify-between desk:border-b-0 desk:py-3"
    >
      {LINKS.map(({ platform, handle, href, icon }) => (
        <li key={platform} className="border-t border-white/15 desk:border-t-0">
          <Magnetic>
            <a
              href={href}
              className="flex h-15 items-center gap-3.5 desk:h-12 desk:rounded-full desk:px-4 desk:gap-3 desk:hover:bg-white/10 text-lg font-semibold text-white transition-colors duration-100 hover:bg-white/8 active:bg-white/12"
            >
              <Image
                src={icon}
                alt=""
                width={28}
                height={28}
                // TikTok's icon is black: on a white tile it stays visible.
                className={`size-7 object-contain desk:size-6 ${platform === "TikTok" ? "rounded-md bg-white p-1" : ""}`}
              />
              <span className="flex flex-1 items-center justify-between desk:flex-none">
                {platform}
                <span className="text-base font-medium text-brand-gray desk:hidden">{handle}</span>
              </span>
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
