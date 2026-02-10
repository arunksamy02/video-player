interface Video {
  slug: string;
}

export function getNextVideo(
  videos: Video[],
  currentSlug: string
): Video | null {
  const idx = videos.findIndex(v => v.slug === currentSlug);
  if (idx === -1) return null;
  return videos[idx + 1] ?? null;
}
