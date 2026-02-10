import { useNavigate } from "react-router-dom";

interface Video {
  title: string;
  mediaUrl: string;
  mediaType: "YOUTUBE";
  thumbnailUrl: string;
  slug: string;
}

interface Props {
  videos: Video[];
  currentSlug: string;
}

export default function RelatedVideoList({
  videos,
  currentSlug,
}: Props) {
  const navigate = useNavigate();

  return (
    <div className="p-4 space-y-3">
      <h3 className="text-sm font-semibold text-zinc-300 mb-2">
        Related Videos
      </h3>

      {videos
        .filter((v) => v.slug !== currentSlug)
        .map((video) => (
          <div
            key={video.slug}
            onClick={() => navigate(`/video/${video.slug}`)}
            className="flex gap-3 cursor-pointer hover:bg-zinc-800 p-2 rounded-lg transition"
          >
            <div className="w-28 h-16 rounded overflow-hidden bg-zinc-700 flex-shrink-0">
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between">
              <p className="text-sm line-clamp-2">
                {video.title}
              </p>
              <span className="text-xs text-zinc-400">
                03:20
              </span>
            </div>
          </div>
        ))}
    </div>
  );
}
