"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import styles from "./landing.module.css";

const screens = {
  sharelog: ["unread-list", "grid", "detail"],
  boardhood: ["collection", "schedule", "stats"],
};

function StatusBar() {
  return (
    <div className={styles.status} aria-hidden="true">
      <span>9:41</span>
      <i />
      <svg viewBox="0 0 55 12" fill="currentColor">
        <path d="M1 10V7h2v3zm3.5 0V5h2v5zM8 10V3h2v7zm3.5 0V1h2v9z" />
        <path d="M17 4Q24-2 31 4l-1.7 1.6q-5.3-4.5-10.6 0zm2.8 2.6q4.2-3.8 8.4 0L26.5 8q-2.5-2-5 0zM22.5 9q1.5-1.5 3 0L24 11z" />
        <rect x="35" y="2" width="17" height="8" rx="2" stroke="currentColor" fill="none" />
        <rect x="36.5" y="3.5" width="14" height="5" rx="1" />
        <path d="M54 4.5v3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Preview({
  app, locale, descriptions, labels,
}: {
  app: keyof typeof screens;
  locale: Locale;
  descriptions: string[];
  labels: Dictionary["appLanding"];
}) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const shots = screens[app];
  function advance(delta: number) {
    setIndex(current => (current + delta + shots.length) % shots.length);
  }

  return (
    <div
      className={styles.gallery}
      role="group"
      aria-label={labels.preview}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) advance(dx < 0 ? 1 : -1);
        start.current = null;
      }}
    >
      <div className={styles.phone}>
        <div className={styles.glass}>
          <StatusBar />
          <div className={styles.screen} aria-live="polite" aria-atomic="true">
            {shots.map((name, i) => (
              <Image
                key={name}
                className={styles.capture}
                alt={descriptions[i]}
                src={`/apps/${app}/${name}-${locale}.webp`}
                width={app === "sharelog" ? 720 : 1050}
                height={app === "sharelog" ? 1565 : 2272}
                aria-hidden={i !== index}
                fetchPriority={i === 0 ? "high" : "low"}
                loading={i === index ? "eager" : "lazy"}
                unoptimized
                draggable={false}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={labels.previous} onClick={() => advance(-1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 5-5 5 5 5" /></svg>
        </button>
        {shots.map((name, i) => (
          <button type="button" key={name} aria-label={descriptions[i]} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span />
          </button>
        ))}
        <button type="button" aria-label={labels.next} onClick={() => advance(1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 5 5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
