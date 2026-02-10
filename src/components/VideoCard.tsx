import { useNavigate } from "react-router-dom";
import type { Video } from "../data/videos";

interface Props {
  video: Video;
}

export default function VideoCard({ video }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/video/${video.slug}`)}
      className="flex gap-3 p-2 rounded-lg cursor-pointer hover:bg-zinc-800 transition"
    >
      {/* Thumbnail */}
      <div className="w-32 h-20 flex-shrink-0 rounded-md overflow-hidden bg-zinc-700">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col justify-between py-1">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">
          {video.title}
        </h3>

        <div className="flex items-center gap-2 text-xs text-zinc-400 mt-1">
          <span className="bg-zinc-700 px-2 py-0.5 rounded">
            AI
          </span>
          <span>03:20</span>
        </div>
      </div>
    </div>
  );
}
