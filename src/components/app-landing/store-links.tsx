"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import styles from "./landing.module.css";

type Platform = "ios" | "android";
type BadgeProps = {
  app: "boardhood" | "sharelog";
  locale: Locale;
  labels: Dictionary["appLanding"];
};

function Badge({ app, locale, labels, platform }: BadgeProps & { platform: Platform }) {
  const apple = platform === "ios";
  return (
    <a
      className={apple ? styles.apple : styles.google}
      href={site.apps[app][platform]}
      aria-label={`${site.apps[app].name} · ${apple ? labels.apple : labels.google}`}
    >
      <Image
        alt={apple ? labels.apple : labels.google}
        src={`/apps/stores/${apple ? "apple" : "google"}-${locale}.${apple ? "svg" : "png"}`}
        width={apple ? (locale === "ko" ? 130 : 120) : 646}
        height={apple ? 40 : 250}
        loading="eager"
        unoptimized
      />
    </a>
  );
}

export function StoreLinks({
  preferred, sticky, ...badge
}: BadgeProps & { preferred: Platform | null; sticky?: boolean }) {
  const [platform, setPlatform] = useState(preferred);
  const [showDock, setShowDock] = useState(false);
  const mainLinks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // iPadOS can send the same user agent as desktop Safari.
    if (!preferred && /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) {
      setPlatform("ios");
    }
  }, [preferred]);

  useEffect(() => {
    const links = mainLinks.current;
    const end = document.getElementById("download");
    if (!sticky || !platform || !links || !end || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(() => {
      setShowDock(links.getBoundingClientRect().bottom <= 0 &&
        end.getBoundingClientRect().top > window.innerHeight);
    });
    observer.observe(links);
    observer.observe(end);
    return () => observer.disconnect();
  }, [sticky, platform]);

  return (
    <>
      <div ref={mainLinks} className={styles.stores} role="group" aria-label={badge.labels.stores} data-device={platform}>
        <Badge {...badge} platform={platform ?? "ios"} />
        <Badge {...badge} platform={platform === "android" ? "ios" : "android"} />
      </div>
      {sticky && platform && showDock && (
        <div className={styles.dock}>
          <Image src={`/apps/${badge.app}/logo.png`} width={36} height={36} alt="" unoptimized />
          <strong>{site.apps[badge.app].name}</strong>
          <Badge {...badge} platform={platform} />
        </div>
      )}
    </>
  );
}
