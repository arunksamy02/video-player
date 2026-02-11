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
        {
          title: "Instagram Ka Naya AI Feature",
          mediaUrl: "https://youtube.com/embed/meVTqNn1P5A",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b2a/T6DpgH_xrEN15r1f3rqu-.png",
          slug: "meVTqNn1P5A",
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
        {
          title: "AI Clone Se Paise Kamao",
          mediaUrl: "https://youtube.com/embed/Wi9cKN6Fg1E",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a883ea8/MuPkcktStazw3ImTOJGIm.png",
          slug: "Wi9cKN6Fg1E",
        },
      ],
    },
    {
      category: {
        slug: "ai-essentials",
        name: "AI Essentials",
        iconUrl:
          "https://media.samajsaathi.com/icons/learn-ai/07-ai-essentials.png",
      },
      contents: [
        {
          title: "50 Lakh Ki AI Course Bilkul Free!",
          mediaUrl: "https://youtube.com/embed/DzCWyUCr9LQ",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b39/BhkweJb1D0L7oiuL4XdSo.png",
          slug: "DzCWyUCr9LQ",
        },
        {
          title: "Google Ka AI Course 100% Free",
          mediaUrl: "https://youtube.com/embed/kmHt5BHXYvU",
          mediaType: "YOUTUBE",
          thumbnailUrl:
            "https://v3b.fal.media/files/b/0a877b3a/3rE_mrJr2af5XMJxEXuV_.png",
          slug: "kmHt5BHXYvU",
        },
      ],
    },
  ],
};
