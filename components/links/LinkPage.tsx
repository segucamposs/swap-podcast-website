import Image from "next/image";
import Link from "next/link";
import { Barlow } from "next/font/google";
import PlatformButtons from "@/components/links/PlatformButtons";
import SocialLinks from "@/components/links/SocialLinks";
import SocialSection from "@/components/links/SocialSection";
import styles from "@/components/links/links.module.css";
import type { PlatformLinks } from "@/lib/episodes/platform-links";
import type { Episode } from "@/lib/episodes/types";

const barlow = Barlow({ subsets: ["latin"], weight: ["500", "600", "800"] });

// The episode is on orange up to the level where the cover turns black, and black
// from there to the top: the dark part of the cover sits on orange and the light part
// on black, so its edges are always clear. Eased steps keep the change soft.
const FADE = ["#000", "#140902", "#421e08", "#803b10", "#bd5717", "#eb6c1d", "#ff751f"];
const COVER_TURNS_BLACK = 72; // % of the cover's height
const FADE_HEIGHT = 3; // rem
const BACKGROUND = `linear-gradient(to bottom, ${FADE.map((color, i) => {
  const offset = (i / (FADE.length - 1) - 0.5) * FADE_HEIGHT;
  return `${color} calc(${COVER_TURNS_BLACK}% + ${offset}rem)`;
}).join(", ")})`;

const COLUMN = "mx-auto w-full max-w-md px-5";

interface LinkPageProps {
  episode?: Episode | null;
  links?: PlatformLinks | null;
  label?: string;
}

/** Order in which each piece comes in when the page opens. */
const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * The page people reach from Instagram, used by /redes and /ep/[number].
 * The first screen is the episode, closed by the "Seguí swapeando." strip (h-15);
 * the social links are always below it.
 */
export default function LinkPage({ episode, links, label }: LinkPageProps) {
  return (
    <main className={`${barlow.className} bg-black pb-8 text-white`}>
      <div className={episode ? "flex min-h-[calc(100svh-3.75rem)] flex-col overflow-hidden bg-brand-orange" : ""}>
        <div className="relative z-10 h-15 shrink-0 bg-black">
          <div className={`${COLUMN} pt-4`}>
            <Image
              src="/logo/swap-logo-transparent.png"
              alt="SWAP Podcast"
              width={4923}
              height={1357}
              sizes="96px"
              className="-ml-[3px] h-6 w-auto"
              priority
            />
          </div>
        </div>
        {episode && links && (
          <>
            {episode.artworkUrl && (
              // Takes the height the title and buttons leave free, so everything
              // fits on the first screen; the cover is as big as that allows.
              <div className="relative z-0 max-h-[min(76vw,25rem)] min-h-34 flex-1">
                <div
                  className="absolute inset-0 flex justify-center"
                  style={{ background: BACKGROUND }}
                >
                  <div className={`${styles.curtain} absolute inset-x-0 top-0`} />
                  {/* Always the complete cover: it already carries the guest and
                      the number, so the page doesn't repeat them. */}
                  <Image
                    src={episode.artworkUrl}
                    alt={["SWAP Podcast", episode.guest, `episodio ${episode.episodeNumber}`]
                      .filter(Boolean)
                      .join(", ")}
                    width={400}
                    height={400}
                    className={`${styles.cover} relative aspect-square h-full w-auto rounded-md`}
                    priority
                  />
                </div>
              </div>
            )}
            <div className={`${COLUMN} relative z-10 my-auto pt-4 pb-5 text-black`}>
              <div className={styles.item} style={order(0)}>
                {label && (
                  <p className="text-base leading-snug font-medium text-black/70">{label}</p>
                )}
                <h1
                  className={`leading-[1.03] font-extrabold tracking-[-0.01em] text-balance uppercase ${episode.title.length > 55 ? "text-2xl/[1.03]" : "text-[1.875rem]"}`}
                  style={{ fontFamily: "inherit" }}
                >
                  {/* The oldest titles start with "#7", which the cover already shows. */}
                  {episode.title.replace(/^#\d+\s*/, "")}
                </h1>
              </div>
              <div className="pt-4">
                <PlatformButtons links={links} />
              </div>
            </div>
          </>
        )}
      </div>
      <SocialSection className={COLUMN}>
        <SocialLinks />
        <Link
          href="/privacidad"
          className="mt-6 inline-block text-base font-medium text-brand-gray transition-colors duration-100 hover:text-white"
        >
          Privacidad
        </Link>
      </SocialSection>
    </main>
  );
}
