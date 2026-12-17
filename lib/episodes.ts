import { podcastEpisodes } from "@/data/site";
import { getLiveExecutiveVoicesEpisodes } from "@/lib/signalAndNoise";

export type Episode = {
  title: string;
  guest?: string;
  date: string;
  description: string;
  url: string;
  thumbnail?: string;
  isArticle?: boolean;
};

export async function getEpisodes(): Promise<Episode[]> {
  const pinnedUrls = podcastEpisodes.flatMap((ep) =>
    "postUrl" in ep && ep.postUrl ? [ep.url, ep.postUrl] : [ep.url],
  );
  const liveEpisodes = await getLiveExecutiveVoicesEpisodes(pinnedUrls);

  const curated: Episode[] = podcastEpisodes.map((ep) => ({
    title: ep.title,
    guest: ep.guest,
    date: ep.date,
    description: ep.description,
    url: ep.url,
    isArticle: "isArticle" in ep ? ep.isArticle : false,
    thumbnail:
      ("image" in ep ? ep.image : undefined) ??
      (ep.videoId ? `https://i.ytimg.com/vi/${ep.videoId}/hqdefault.jpg` : undefined),
  }));

  const fresh: Episode[] = liveEpisodes.map((ep) => ({
    title: ep.title,
    date: ep.date,
    description: ep.description,
    url: ep.url,
    thumbnail: ep.image,
    isArticle: ep.isArticle,
  }));

  return [...fresh, ...curated];
}
