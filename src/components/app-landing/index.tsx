import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Artwork, FeatureIcon } from "./artwork";
import { StoreLinks } from "./store-links";
import styles from "./landing.module.css";

type App = keyof typeof site.apps;

export async function landingMetadata(app: App): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  const { title, lede: description } = t[app];
  const url = `${site.url}/apps/${app}`;
  const images = [`/apps/${app}/social.jpg`];
  return {
    title,
    description,
    alternates: { canonical: url },
    itunes: app === "coffeenchat" ? undefined : { appId: site.apps[app].ios.split("/id")[1] },
    openGraph: {
      type: "website", title, description, siteName: site.name, url, images,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      alternateLocale: [locale === "ko" ? "en_US" : "ko_KR"],
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

async function preferredStore() {
  const request = await headers();
  const agent = [request.get("sec-ch-ua-platform"), request.get("user-agent")].join(" ");
  if (/Android/i.test(agent)) return "android";
  if (/iPhone|iPad|iPod|\biOS\b|Macintosh.*Mobile\//i.test(agent)) return "ios";
  return null;
}

export async function AppLanding({ app }: { app: App }) {
  const [{ t, locale }, preferred] = await Promise.all([getDictionary(), preferredStore()]);
  const copy = t[app];
  const labels = t.appLanding;
  const logo = app === "coffeenchat" ? "/apps/coffeenchat/mark.svg" : `/apps/${app}/logo.png`;
  const storeProps = { locale, labels, preferred };
  return (
    <div className={styles.landing} data-brand={app}>
      <section className={styles.hero} aria-labelledby="app-name">
        <div className={styles.heroInner}>
          <div className={styles.pitch}>
            <div className={styles.identity}>
              <Image src={logo} width={58} height={58} alt="" unoptimized loading="eager" />
              <h1 id="app-name">{copy.title}</h1>
            </div>
            <p className={styles.headline}>
              {copy.headline}{" "}
              <span>
                {copy.accent}
                <svg viewBox="0 0 360 23" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 19C105-3 241-4 354 11C201 2 101 14 5 22C2 22 1 20 4 19Z" fill="currentColor"/>
                </svg>
              </span>
            </p>
            <p className={styles.lede}>{copy.lede}</p>
            {app === "coffeenchat" ? (
              <div className={styles.coming}>
                <a className={styles.action} href="#features">{t.coffeenchat.explore}</a>
                <span>{t.coffeenchat.status}</span>
              </div>
            ) : (
              <>
                <StoreLinks {...storeProps} app={app} sticky />
                <p className={styles.note}>
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="8.4" stroke="currentColor" strokeWidth="1.65"/>
                    <path d="m6.3 10 2.4 2.4 4.8-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {labels.free}
                </p>
              </>
            )}
          </div>
          <Artwork app={app} locale={locale} t={t} />
        </div>
      </section>
      <section id="features" className={styles.features} aria-label={labels.overview}>
        {copy.highlights.map(([title, description], i) => (
          <article key={title}>
            <span className={styles.featureIcon}><FeatureIcon app={app} index={i} /></span>
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>
      <section className={styles.end} id="download">
        <div className={styles.finish}>
          <div>
            <h2>{copy.endTitle}</h2>
            {app === "coffeenchat" && <p>{t.coffeenchat.developmentBody}</p>}
          </div>
          {app === "coffeenchat" ? (
            <Link className={styles.action} href="/contact">{t.coffeenchat.contact}</Link>
          ) : <StoreLinks {...storeProps} app={app} />}
        </div>
        <nav className={styles.policies} aria-label={labels.help}>
          {app === "sharelog" ? (
            <>
              <Link href={site.apps.sharelog.privacy}>{t.sharelog.privacy}</Link>
              <Link href="/terms">{t.sharelog.terms}</Link>
              <Link href={site.apps.sharelog.deletion}>{t.sharelog.deleteAccount}</Link>
              <a href={`mailto:${site.apps.sharelog.support}`}>{site.apps.sharelog.support}</a>
            </>
          ) : (
            <>
              <Link href="/privacy">{app === "boardhood" ? t.boardhood.privacy : t.nav.privacy}</Link>
              <Link href="/terms">{t.nav.terms}</Link>
              <Link href="/support">{t.nav.support}</Link>
            </>
          )}
          <Link href="/apps">{labels.more}</Link>
        </nav>
      </section>
    </div>
  );
}
