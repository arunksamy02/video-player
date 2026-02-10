import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { rawDataset } from "../data/videos";
import RelatedVideoList from "../components/RelatedVideoList";
import { usePlayerStore } from "../store/playerStore";
import { getNextVideo } from "../utils/getNextVideo";

export default function VideoPlayerPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setVideo, minimize } = usePlayerStore();

  // 1️⃣ Find category & video
  const categoryGroup = rawDataset.categories.find((group) =>
    group.contents.some((v) => v.slug === slug)
  );

  const video = categoryGroup?.contents.find(
    (v) => v.slug === slug
  );

  // 2️⃣ Early return (NO hooks after this)
  if (!video || !categoryGroup) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Video not found
      </div>
    );
  }

  // 3️⃣ Auto-play next state
  const [showNext, setShowNext] = useState(false);
  const [countdown, setCountdown] = useState(2);

  const nextVideo = getNextVideo(
    categoryGroup.contents,
    video.slug
  );

  // 4️⃣ Store current video globally (CORRECT PLACE)
  useEffect(() => {
    setVideo(video);
  }, [video, setVideo]);

  // 5️⃣ Countdown effect
  useEffect(() => {
    if (!showNext || !nextVideo) return;

    if (countdown === 0) {
      navigate(`/video/${nextVideo.slug}`);
      return;
    }

    const t = setTimeout(
      () => setCountdown((c) => c - 1),
      1000
    );
    return () => clearTimeout(t);
  }, [showNext, countdown, nextVideo, navigate]);

  // 6️⃣ Simulate video end (demo purpose)
  useEffect(() => {
    setCountdown(2);
    setShowNext(false);

    const t = setTimeout(() => {
      if (nextVideo) setShowNext(true);
    }, 8000);

    return () => clearTimeout(t);
  }, [video.slug, nextVideo]);

  // 7️⃣ UI
  return (
    <motion.div
      className="min-h-screen bg-black text-white"
      drag="y"
      dragConstraints={{ top: 0, bottom: 300 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 120) {
          minimize();
          navigate("/");
        }
      }}
    >
      {/* Header */}
      <div className="p-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-zinc-400"
        >
          ← Back
        </button>
        <h1 className="text-sm font-semibold line-clamp-1">
          {video.title}
        </h1>
      </div>

      {/* Player */}
      <div className="w-full aspect-video bg-black">
        <iframe
          key={video.slug}
          src={`${video.mediaUrl}?autoplay=1&mute=1`}
          className="w-full h-full"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      </div>

      {/* Info */}
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-base font-semibold">
          {video.title}
        </h2>
        <p className="text-xs text-zinc-400">
          {categoryGroup.category.name}
        </p>
      </div>

      {/* Related */}
      <RelatedVideoList
        videos={categoryGroup.contents}
        currentSlug={video.slug}
      />

      {/* Auto-play next UI */}
      {showNext && nextVideo && (
        <div className="fixed bottom-24 left-4 right-4 bg-zinc-900 p-3 rounded-lg flex items-center justify-between">
          <span className="text-sm">
            Playing next in {countdown}s
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setShowNext(false)}
              className="text-xs px-2 py-1 bg-zinc-700 rounded"
            >
              Cancel
            </button>
            <button
              onClick={() =>
                navigate(`/video/${nextVideo.slug}`)
              }
              className="text-xs px-2 py-1 bg-blue-600 rounded"
            >
              Play Now
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
