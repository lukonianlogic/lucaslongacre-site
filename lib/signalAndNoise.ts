import { XMLParser } from "fast-xml-parser";
import { stripHtml } from "@/lib/text";

export type LiveEpisode = {
  title: string;
  url: string;
  date: string;
  description: string;
  image?: string;
  isArticle: boolean;
};

const TAG_URL = "https://www.signalandnoise.ai/resources/tags/lucas-longacre";
const FEED_URL = "https://www.signalandnoise.ai/blog-feed.xml";
const REVALIDATE = { next: { revalidate: 3600 } };

// Signal & Noise is a Wix blog that mixes several hosts into one site. Its tag
// page for Lucas lists their posts long after they leave the RSS feed, which only
// holds the 20 newest, so the feed is just a backstop for a post that names them
// but has not been tagged yet.
async function fetchText(url: string): Promise<string> {
  try {
    const res = await fetch(url, REVALIDATE);
    return res.ok ? await res.text() : "";
  } catch {
    return "";
  }
}

async function taggedUrls(): Promise<string[]> {
  const html = await fetchText(TAG_URL);
  const links = html.matchAll(/href="(https:\/\/www\.signalandnoise\.ai\/post\/[^"]+)"/g);
  return Array.from(links, (match) => match[1]);
}

async function feedUrls(): Promise<string[]> {
  const xml = await fetchText(FEED_URL);
  if (!xml) return [];

  try {
    const feed = new XMLParser({ ignoreAttributes: false }).parse(xml);
    const items = feed?.rss?.channel?.item ?? [];
    const list: Record<string, unknown>[] = Array.isArray(items) ? items : [items];

    return list
      .filter((item) => `${item.title} ${item.description}`.includes("Lucas Longacre"))
      .map((item) => item.link)
      .filter((link): link is string => typeof link === "string");
  } catch {
    return [];
  }
}

function meta(html: string, property: string): string {
  const match = html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`));
  return stripHtml(match?.[1] ?? "");
}

function shorten(text: string, max = 200): string {
  return text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max))}…`;
}

async function readPost(url: string): Promise<(LiveEpisode & { published: string }) | null> {
  const html = await fetchText(url);
  const title = meta(html, "og:title");
  if (!title) return null;

  const published = html.match(/"datePublished":"([^"]+)"/)?.[1] ?? "";

  return {
    title,
    url,
    published,
    date: published
      ? new Date(published).toLocaleDateString("en-US", { month: "long", year: "numeric" })
      : "",
    description: shorten(meta(html, "og:description")),
    image: meta(html, "og:image") || undefined,
    // Interviews embed a video and written articles don't.
    isArticle: !/youtube\.com\/(embed|watch)|youtu\.be\/|i\.ytimg\.com\/vi\//.test(html),
  };
}

/** Lucas's Signal & Noise posts that are not already pinned, newest first. */
export async function getLiveExecutiveVoicesEpisodes(
  pinnedUrls: string[],
): Promise<LiveEpisode[]> {
  const [fromFeed, fromTag] = await Promise.all([feedUrls(), taggedUrls()]);
  const pinned = new Set(pinnedUrls.map((url) => decodeURI(url)));
  const fresh = new Map(
    [...fromFeed, ...fromTag]
      .map((url) => [decodeURI(url), url] as const)
      .filter(([key]) => !pinned.has(key)),
  );

  const posts = await Promise.all(Array.from(fresh.values(), readPost));

  return posts
    .filter((post) => post !== null)
    .sort((a, b) => b.published.localeCompare(a.published));
}
