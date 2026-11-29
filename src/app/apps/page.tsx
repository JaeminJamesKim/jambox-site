import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.appsPage.title, description: t.appsPage.body };
}

function AppBadges({
  status,
  inDevelopment = false,
}: {
  status: string;
  inDevelopment?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
      <span
        className={`whitespace-nowrap rounded-full px-3 py-1 ${
          inDevelopment
            ? "bg-wood/25 text-ink-soft"
            : "bg-forest/12 text-forest-deep"
        }`}
      >
        {status}
      </span>
      {["iOS", "Android"].map((platform) => (
        <span key={platform} className="whitespace-nowrap rounded-full bg-ink/5 px-3 py-1 text-ink-soft">
          {platform}
        </span>
      ))}
    </div>
  );
}

export default async function AppsPage() {
  const { t } = await getDictionary();

  return (
    <>
      <PageIntro
        kicker={t.appsPage.kicker}
        title={t.appsPage.title}
        lede={t.appsPage.body}
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:px-8 md:grid-cols-2">
        <article className="flex flex-col rounded-[1.75rem] border border-line bg-paper p-7">
          <AppBadges status={t.appsPage.live} />
          <h2 className="font-display mt-5 text-3xl font-semibold text-ink">
            Boardhood
          </h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
            {t.appsPage.boardhoodSummary}
          </p>
          <Link
            href="/apps/boardhood"
            className="mt-6 text-sm font-semibold text-forest hover:text-forest-deep"
          >
            {t.appsPage.boardhoodCta} →
          </Link>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-line bg-paper p-7">
          <AppBadges status={t.appsPage.live} />
          <h2 className="font-display mt-5 text-3xl font-semibold text-ink">
            Sharelog
          </h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
            {t.appsPage.sharelogSummary}
          </p>
          <Link
            href="/apps/sharelog"
            className="mt-6 text-sm font-semibold text-forest hover:text-forest-deep"
          >
            {t.appsPage.sharelogCta} →
          </Link>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-line bg-paper p-7">
          <AppBadges status={t.coffeenchat.status} inDevelopment />
          <h2 className="font-display mt-5 text-3xl font-semibold text-ink">
            {t.coffeenchat.title}
          </h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
            {t.appsPage.coffeenchatSummary}
          </p>
          <Link
            href="/apps/coffeenchat"
            className="mt-6 text-sm font-semibold text-[#3F2E26] hover:text-ink"
          >
            {t.appsPage.coffeenchatCta} →
          </Link>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-dashed border-line bg-cream p-7">
          <AppBadges status={t.appsPage.labNote} inDevelopment />
          <h2 className="font-display mt-5 text-3xl font-semibold text-ink">
            {t.appsPage.labTitle}
          </h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
            {t.appsPage.labSummary}
          </p>
        </article>
      </div>
    </>
  );
}
