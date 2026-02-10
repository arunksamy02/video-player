export interface Category {
  slug: string;
  name: string;
  iconUrl: string;
}

export interface Video {
  title: string;
  mediaUrl: string;
  mediaType: "YOUTUBE";
  thumbnailUrl: string;
  slug: string;
}

export interface CategoryWithVideos {
  category: Category;
  contents: Video[];
}

/**
 * EXACT assignment dataset
 */
export const rawDataset: { categories: CategoryWithVideos[] } = {
  categories: [
    {
      category: {
        slug: "social-media-ai",
        name: "Social Media AI",
        iconUrl:
          "https://media.samajsaathi.com/icons/learn-ai/04-social-media-ai.png",
      },
      contents: [
        {
          title: "AI Motivational Reel Banao Free Mein",
          mediaUrl: "https://youtube.com/embed/_HL7l_62bUc",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b29/TC9Jbr_MBNoEJm5Mwhc2F.png",
          slug: "_HL7l_62bUc",
        },
        {
          title: "Social Media Ke Liye Facts Video Banao",
          mediaUrl: "https://youtube.com/embed/avZd1bSvqyE",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b28/7hy7WSculPFwQtcVu0BzN.png",
          slug: "avZd1bSvqyE",
        },
      ],
    },
    {
      category: {
        slug: "ai-income",
        name: "AI Income",
        iconUrl:
          "https://media.samajsaathi.com/icons/learn-ai/05-ai-income.png",
      },
      contents: [
        {
          title: "Yeh Free AI Tool Se Paise Kamao",
          mediaUrl: "https://youtube.com/embed/TpW3QxwADgE",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b2e/SK5TdlG5x5Tc-KG29U_Jm.png",
          slug: "TpW3QxwADgE",
        },
      ],
    },
  ],
};
