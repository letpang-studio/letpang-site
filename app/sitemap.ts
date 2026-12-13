import { newsPath, wakppopNews } from "@/lib/wakppop-news";
// app/sitemap.ts
import type { MetadataRoute } from "next";
import { glossaryEntries } from "@/lib/toy-glossary";
import { wakppopPath, wakppopPaths } from "@/lib/wakppop";
import toyArt from "@/lib/wakppop-toys.json";
import { gamePagePath, gamePages } from "@/lib/gamePages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.letpang.com";

  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-03T00:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-03T00:00:00+09:00"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/studio`,
      lastModified: new Date("2026-12-14T00:00:00+09:00"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/games/hanja-explorer`,
      lastModified: new Date("2026-10-24T00:00:00+09:00"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/wakppop`,
      lastModified: new Date("2026-12-04T00:00:00+09:00"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/hanja-explorer/privacy`,
      lastModified: new Date("2026-12-03T00:00:00+09:00"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date("2026-12-03T00:00:00+09:00"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date("2026-12-03T00:00:00+09:00"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
  const koreanOnly: MetadataRoute.Sitemap = gamePages.map(({ slug, release }) => ({
    url: `${baseUrl}${gamePagePath(slug)}`,
    lastModified: new Date(release ? `${release.date}T00:00:00+09:00` : "2026-12-01T00:00:00+09:00"),
    changeFrequency: "monthly",
    priority: 0.9,
  }));
  return [...pages.flatMap((page): MetadataRoute.Sitemap => {
    const path = page.url.slice(baseUrl.length);
    if (path === wakppopPath) {
      const languages = Object.fromEntries(Object.entries(wakppopPaths).map(([language, route]) => [language, `${baseUrl}${route}`]));
      return Object.values(languages).map(url => ({ ...page, url, images: toyArt.map(toy => `${baseUrl}${toy.image}`), alternates: { languages: { ...languages, "x-default": `${baseUrl}${wakppopPaths.en}` } } }));
    }
    const englishUrl = `${baseUrl}/en${path}`;
    if (["", "/about", "/studio", "/support"].includes(path)) {
      const japaneseUrl = `${baseUrl}/ja${path}`;
      const alternates = { languages: { ko: page.url, en: englishUrl, ja: japaneseUrl, "x-default": englishUrl } };
      return [page.url, englishUrl, japaneseUrl].map(url => ({ ...page, url, alternates }));
    }
    const alternates = { languages: { ko: page.url, en: englishUrl } };
    return [{ ...page, alternates }, { ...page, url: englishUrl, alternates }];
  }), ...koreanOnly, ...(["ko", "en", "ja"] as const).flatMap(locale => [undefined, ...wakppopNews].map(post => ({ url: `${baseUrl}${newsPath(locale)}${post ? `/${post.slug}` : ""}`, lastModified: new Date("2026-12-04T12:00:00+09:00"), changeFrequency: "weekly" as const, priority: post ? 0.7 : 0.8, alternates: { languages: Object.fromEntries((["ko", "en", "ja"] as const).map(l => [l, `${baseUrl}${newsPath(l)}${post ? `/${post.slug}` : ""}`])) } }))), ...["/glossary", ...glossaryEntries.map(entry => `/glossary/${entry.id}`)].map(path => ({ url: `${baseUrl}${path}`, lastModified: new Date("2026-12-03T22:00:00+09:00"), changeFrequency: "monthly" as const, priority: path === "/glossary" ? 0.8 : 0.6 }))].filter(page => !new URL(page.url).pathname.startsWith("/glossary") && !new URL(page.url).pathname.includes("/games/wakppop/news"));
}
