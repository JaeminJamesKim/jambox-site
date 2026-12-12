import { cookies, headers } from "next/headers";
import en from "../../translations/en.json";
import ko from "../../translations/ko.json";

export type Locale = "en" | "ko";
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ko: ko as Dictionary,
};

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get("locale")?.value;
  if (value === "ko" || value === "en") return value;

  // A visitor's saved choice wins. Otherwise respect the browser's ranked locales.
  const preferences = (await headers()).get("accept-language") ?? "";
  let best: Locale = "en";
  let bestQuality = 0;
  for (const preference of preferences.toLowerCase().split(",")) {
    const [tag, weight] = preference.trim().split(/\s*;\s*q\s*=\s*/);
    const language = tag.split("-")[0];
    const quality = weight === undefined ? 1 : Number(weight);
    if ((language === "ko" || language === "en") && quality > bestQuality && quality <= 1) {
      best = language;
      bestQuality = quality;
    }
  }
  return best;
}

export async function getDictionary(): Promise<{
  locale: Locale;
  t: Dictionary;
}> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ko" : "en";
}
