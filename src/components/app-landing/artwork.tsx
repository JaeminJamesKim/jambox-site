import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Preview } from "./preview";
import styles from "./landing.module.css";

const objects = {
  sharelog: ["link", "bookmark"],
  boardhood: ["die", "meeple"],
  coffeenchat: ["chat", "cup"],
};

export function Artwork({ app, locale, t }: {
  app: keyof typeof objects;
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <div className={styles.art}>
      <svg className={styles.backdrop} viewBox="0 0 600 650" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="paint" x1="0.15" y1="0.1" x2="0.86" y2="1">
            <stop stopColor="var(--sunrise)" />
            <stop offset="1" stopColor="var(--sunset)" />
          </linearGradient>
        </defs>
        <path d="M72 345C66 208 185 113 347 94C496 77 569 173 549 337C530 479 393 570 243 563C121 558 79 479 72 345Z" fill="url(#paint)" />
        <path d="M95 260C122 198 172 171 222 164M478 476Q504 452 518 424" stroke="white" strokeWidth="2" opacity=".55" strokeLinecap="round"/>
        <path d="M119 453C28 467 4 419 68 348C143 262 374 181 510 198C646 215 516 380 346 435" stroke="var(--orbit)" strokeWidth="2.2" strokeDasharray="6 9" strokeLinecap="round" />
        <path d="M135 95Q166 126 190 132M175 71l21 44M109 139l49 12" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
        <path d="M495 91c3 19 7 23 24 27-17 4-21 9-24 26-4-17-9-22-25-26 16-4 21-8 25-27ZM71 471c2 12 6 16 17 19-11 3-15 7-17 19-3-12-7-16-18-19 11-3 15-7 18-19Z" fill="var(--accent)"/>
        <path d="M104 267c3 17 6 21 21 24-15 4-18 8-21 23-4-15-8-19-22-23 14-3 18-7 22-24ZM479 338c2 11 6 15 16 18-10 2-14 6-16 17-3-11-6-15-17-17 11-3 14-7 17-18Z" fill="#fff"/>
        <circle cx="515" cy="173" r="5" fill="var(--sunset)"/>
        <circle cx="123" cy="526" r="6" fill="var(--sunset)"/>
      </svg>
      {app === "coffeenchat" ? (
        <Image className={styles.passport} src="/apps/coffeenchat/passport.webp" alt={t.coffeenchat.artAlt} width={760} height={1140} loading="eager" fetchPriority="high" unoptimized />
      ) : (
        <Preview app={app} locale={locale} descriptions={t[app].screens} labels={t.appLanding} />
      )}
      {objects[app].map((name, i) => (
        <Image className={i === 0 ? styles.topObject : styles.bottomObject} key={name} src={`/apps/${app}/${name}.webp`} width={336} height={336} loading="eager" unoptimized alt="" />
      ))}
    </div>
  );
}

const icons = {
  sharelog: [
    <path key="share" d="M12 16V2m-5 5 5-5 5 5M7 10H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2" />,
    <path key="search" d="M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.2 5.3L22 22" />,
    <path key="folder" d="M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Zm7 7h6m-3-3v6" />,
  ],
  boardhood: [
    <path key="shelf" d="M3 4h5v16H3zm5 2h5v14H8zm6.5 0 4-1.2L22 19l-4 1Z" />,
    <path key="group" d="M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m10-14a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm4-3a3.5 3.5 0 0 1 0 7m6 10v-2a5 5 0 0 0-4-5" />,
    <path key="stats" d="M4 20V10m8 10V4m8 16v-7" strokeWidth="3.5"/>,
  ],
  coffeenchat: [
    <path key="talk" d="M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4-.8L3 21l1.5-5a9 9 0 1 1 16.5-5ZM8 10h8m-8 4h5" />,
    <path key="cafe" d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h2a3 3 0 0 1 0 6h-2M8 6V3m5 3V3" />,
    <path key="passport" d="M5 21V4a2 2 0 0 1 2-2h12v20H7a2 2 0 0 1 0-4h12M9 7h6m-6 4h4" />,
  ],
};

export function FeatureIcon({ app, index }: { app: keyof typeof icons; index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[app][index]}
    </svg>
  );
}
