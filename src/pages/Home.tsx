import VideoCard from "../components/VideoCard";
import { rawDataset } from "../data/videos";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white p-4 space-y-8">
      {rawDataset.categories.map((group) => (
        <div key={group.category.slug}>
          <h2 className="text-lg font-bold mb-3">
            {group.category.name}
          </h2>

          <div className="space-y-3">
            {group.contents.map((video) => (
              <VideoCard
                key={video.slug}
                video={video}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
