import { create } from "zustand";

interface Video {
  title: string;
  mediaUrl: string;
  mediaType: "YOUTUBE";
  thumbnailUrl: string;
  slug: string;
}

interface PlayerState {
  currentVideo: Video | null;
  isMinimized: boolean;

  setVideo: (video: Video) => void;
  minimize: () => void;
  restore: () => void;
  close: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentVideo: null,
  isMinimized: false,

  setVideo: (video) =>
    set({
      currentVideo: video,
      isMinimized: false,
    }),

  minimize: () =>
    set({
      isMinimized: true,
    }),

  restore: () =>
    set({
      isMinimized: false,
    }),

  close: () =>
    set({
      currentVideo: null,
      isMinimized: false,
    }),
}));
