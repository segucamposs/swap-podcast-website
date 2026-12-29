"use client";

import styles from "@/components/links/links.module.css";

const REACH_X = 9; // px, how far it leans at the edge
const REACH_Y = 6;

/**
 * Leans its content toward the mouse, like the button on segucampos.com.
 * The outer box stays still, so the target never moves away from the cursor.
 */
export default function Magnetic({ children }: { children: React.ReactNode }) {
  function lean(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--mx", `${(x * REACH_X).toFixed(1)}px`);
    event.currentTarget.style.setProperty("--my", `${(y * REACH_Y).toFixed(1)}px`);
  }

  function rest(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--mx");
    event.currentTarget.style.removeProperty("--my");
  }

  return (
    <div onPointerMove={lean} onPointerLeave={rest}>
      <div className={styles.lean}>{children}</div>
    </div>
  );
}
