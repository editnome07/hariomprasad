export interface ProjectItem {
  id: number;
  title: string;
  aspect: "vertical" | "horizontal";
  thumbnail?: string;
  videoUrl: string;
  description?: string;
  roles?: string[];
}

export const projects: ProjectItem[] = [
  // 4 Reel-sized videos (9:16)
  {
    id: 1,
    title: "Reel Project 01",
    aspect: "vertical",
    thumbnail: "",
    videoUrl: "/assets/videos/reel-1.mp4",
    description: "Placeholder for reel-sized video 1.",
  },
  {
    id: 2,
    title: "Reel Project 02",
    aspect: "vertical",
    thumbnail: "",
    videoUrl: "/assets/videos/reel-2.mp4",
    description: "Placeholder for reel-sized video 2.",
  },
  {
    id: 3,
    title: "Reel Project 03",
    aspect: "vertical",
    thumbnail: "",
    videoUrl: "/assets/videos/reel-3.mp4",
    description: "Placeholder for reel-sized video 3.",
  },
  {
    id: 4,
    title: "Reel Project 04",
    aspect: "vertical",
    thumbnail: "",
    videoUrl: "/assets/videos/reel-4.mp4",
    description: "Placeholder for reel-sized video 4.",
  },
  // 4 Long-form videos (16:9)
  {
    id: 5,
    title: "Long Form Project 01",
    aspect: "horizontal",
    thumbnail: "",
    videoUrl: "/assets/videos/long-1.mp4",
    description: "Placeholder for long-form video 1.",
  },
  {
    id: 6,
    title: "Long Form Project 02",
    aspect: "horizontal",
    thumbnail: "",
    videoUrl: "/assets/videos/long-2.mp4",
    description: "Placeholder for long-form video 2.",
  },
  {
    id: 7,
    title: "Long Form Project 03",
    aspect: "horizontal",
    thumbnail: "",
    videoUrl: "/assets/videos/long-3.mp4",
    description: "Placeholder for long-form video 3.",
  },
  {
    id: 8,
    title: "Long Form Project 04",
    aspect: "horizontal",
    thumbnail: "",
    videoUrl: "/assets/videos/long-4.mp4",
    description: "Placeholder for long-form video 4.",
  },
];
