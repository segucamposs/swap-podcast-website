"use client";

import { useEffect, useRef, useState } from "react";
import Chevron from "@/components/links/Chevron";
import styles from "@/components/links/links.module.css";
import { smoothScrollTo } from "@/components/links/smooth-scroll";

interface SocialSectionProps {
  className: string;
  children: React.ReactNode;
}

/** "Seguí swapeando." strip: closes the first screen and scrolls to the social links. */
export default function SocialSection({ className, children }: SocialSectionProps) {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.1) element.dataset.reveal = "shown";
        // At the top the list touches the screen's bottom edge, which counts as
        // intersecting: only the ratio tells that none of it is visible.
        else if (entry.intersectionRatio === 0 && !element.dataset.reveal)
          element.dataset.reveal = "waiting";
        setOpen(entry.intersectionRatio >= 0.6);
      },
      { threshold: [0, 0.01, 0.1, 0.6] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function handleClick(event: React.MouseEvent) {
    event.preventDefault();
    smoothScrollTo(open ? 0 : (section.current?.offsetTop ?? 0));
  }

  return (
    <section ref={section} id="redes" className="desk:shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]">
      <h2 className={styles.strip} style={{ fontFamily: "inherit" }}>
        <a
          href="#redes"
          onClick={handleClick}
          aria-label={open ? "Seguí swapeando. Volver arriba" : "Seguí swapeando. Ver nuestras redes"}
          className={`${className} group flex h-15 items-center justify-between text-xl font-semibold`}
        >
          Seguí swapeando.
          <span className={styles.drift}>
            <span
              className={`-mr-3 flex size-11 items-center justify-center rounded-full transition-transform duration-700 ease-in-out motion-reduce:transition-none ${open ? "-rotate-90" : "rotate-90"}`}
            >
              <Chevron />
            </span>
          </span>
        </a>
      </h2>
      <div ref={list} className={`${className} ${styles.list}`}>
        {children}
      </div>
    </section>
  );
}
