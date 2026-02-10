import { useNavigate } from "react-router-dom";
import { usePlayerStore } from "../store/playerStore";

export default function MiniPlayer() {
  const navigate = useNavigate();
  const {
    currentVideo,
    isMinimized,
    restore,
    close,
  } = usePlayerStore();

  if (!currentVideo || !isMinimized) return null;

  return (
    <div className="fixed bottom-2 left-2 right-2 bg-zinc-900 rounded-lg shadow-lg flex items-center gap-3 p-2">
      <div
        className="w-24 h-14 bg-black rounded overflow-hidden cursor-pointer"
        onClick={() => {
          restore();
          navigate(`/video/${currentVideo.slug}`);
        }}
      >
        <iframe
          src={`${currentVideo.mediaUrl}?autoplay=1&mute=1`}
          className="w-full h-full pointer-events-none"
        />
      </div>

      <p className="text-xs text-white flex-1 line-clamp-2">
        {currentVideo.title}
      </p>

      <button
        onClick={close}
        className="text-xs text-red-400"
      >
        ✕
      </button>
    </div>
  );
}
