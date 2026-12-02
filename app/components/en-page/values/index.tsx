import Image from "next/image";

import { revealDelay } from "../../motion/reveal";
import RevealLines from "../../motion/reveal-lines";
import styles from "./values.module.css";

export default function Values() {
  return (
    <section
      id="values"
      className={styles.section}
      aria-labelledby="values-title"
    >
      <div className={styles.inner}>
        <div className={styles.background} aria-hidden="true">
          <Image
            className={`${styles.image} ${styles.mobileImage}`}
            src="/values-mobile-bg.avif"
            width={1533}
            height={2169}
            alt=""
            unoptimized
          />
          <Image
            className={`${styles.image} ${styles.desktopImage}`}
            src="/values-desktop-bg.avif"
            width={7680}
            height={4000}
            // without sizes it went out at 3840 even on a 1920 screen
            sizes="(min-width: 641px) 100vw, 1px"
            quality={90}
            alt=""
          />
          <span className={styles.shade} />
        </div>

        <div className={styles.content}>
          <h2 id="values-title" className={styles.title} data-reveal>
            OUR VALUES
          </h2>
          <p
            className={styles.description}
            data-reveal-group
            style={revealDelay(150)}
          >
            <RevealLines
              pieces={[
                "A finished building",
                { br: undefined },
                " can't be redrawn.",
                { br: undefined },
                // with the dash this line is too long for a phone (347 of the
                // 358 without it), so there it breaks in two
                "So we build as if ",
                { br: "inline-block sm:hidden" },
                "we'll live here",
                // a dash never starts a line (the client's rule of 2026-11-26):
                // on phones it closes this one; desktops keep it on a line of
                // its own, as Figma draws it (the client's word, 2026-12-01)
                { nbsp: "sm:hidden" },
                { br: "hidden sm:inline" },
                "—",
                { br: undefined },
                "because for decades,",
                { br: undefined },
                "someone will.",
              ]}
            />
          </p>
        </div>
      </div>
    </section>
  );
}
