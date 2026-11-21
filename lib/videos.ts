import videos from "@/content/videos.json";

export type RecipeVideo = {
  youtubeId: string;
  title: string;
  description?: string;
  uploadDate: string; // ISO date-time
};

const map = videos as Record<string, RecipeVideo>;

export function getVideo(slug: string): RecipeVideo | null {
  const v = map[slug];
  return v && /^[A-Za-z0-9_-]{11}$/.test(v.youtubeId) ? v : null;
}

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytWatch = (id: string) => `https://www.youtube.com/shorts/${id}`;
export const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

export function videoObject(v: RecipeVideo, fallbackDescription: string) {
  return {
    "@type": "VideoObject",
    name: v.title,
    description: v.description || fallbackDescription,
    thumbnailUrl: [ytThumb(v.youtubeId)],
    uploadDate: v.uploadDate,
    contentUrl: ytWatch(v.youtubeId),
    embedUrl: ytEmbed(v.youtubeId),
  };
}
