import Image from "next/image";
import Chevron from "@/components/links/Chevron";
import Magnetic from "@/components/links/Magnetic";
import styles from "@/components/links/links.module.css";
import type { PlatformLinks } from "@/lib/episodes/platform-links";

const PLATFORMS = [
  { key: "spotify", name: "Spotify", icon: "/icons/spotify.png" },
  { key: "youtube", name: "YouTube", icon: "/icons/youtube.png" },
  { key: "apple", name: "Apple Podcasts", icon: "/icons/apple-podcasts.png" },
] as const;

/**
 * Links open in the same tab on purpose: most visits come from Instagram's
 * in-app browser, where new tabs are unreliable.
 */
export default function PlatformButtons({ links }: { links: PlatformLinks }) {
  return (
    <ul role="list" className="grid gap-2">
      {PLATFORMS.map(({ key, name, icon }, i) => (
        <li key={key} className={styles.item} style={{ "--i": i + 1 } as React.CSSProperties}>
          <Magnetic>
            <a
              href={links[key]}
              className="group flex h-13 items-center gap-3.5 rounded-full bg-black pr-6 pl-3.5 text-lg font-semibold text-white transition duration-100 ease-out hover:bg-neutral-900 active:scale-[0.98] active:bg-neutral-900 desk:bg-neutral-900 desk:hover:bg-neutral-800 desk:focus-visible:outline-brand-orange focus-visible:outline-black motion-reduce:active:scale-100"
            >
              <Image src={icon} alt="" width={32} height={32} className="size-8 object-contain" />
              <span className="flex-1">{name}</span>
              <span className="desk:-mr-3.5 desk:flex desk:size-8 desk:items-center desk:justify-center desk:rounded-full desk:group-hover:bg-brand-orange desk:[&_svg]:transition-colors desk:group-hover:[&_svg]:stroke-black">
                <Chevron />
              </span>
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
