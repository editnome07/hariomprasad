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
  // 4 Reel-based videos (9:16)
  {
    id: 1,
    title: "Metro Media Style",
    aspect: "vertical",
    videoUrl: "/assets/videos/METRO MEDIA STYLE .mp4",
    description: "Fast-paced Metro Media style reel edit with dynamic pacing and sound design.",
  },
  {
    id: 2,
    title: "Reels Edits with Minimal Motion",
    aspect: "vertical",
    videoUrl: "/assets/videos/REELS EDITS WITH MINIMAL MOTION.mp4",
    description: "Clean short-form reel edit featuring subtle, minimal motion graphics.",
  },
  {
    id: 3,
    title: "Reels with Motion Graphic Edits",
    aspect: "vertical",
    videoUrl: "/assets/videos/REELS WITH MOTION GRAPHIC EDITS  (1).mp4",
    description: "High-retention vertical reel powered by custom motion graphics.",
  },
  {
    id: 4,
    title: "Trending Reels Edits",
    aspect: "vertical",
    videoUrl: "/assets/videos/TRENDING REELS EDITS (1).mp4",
    description: "Trending short-form edit crafted for hooks, pacing, and social retention.",
  },
  // 4 Long-form videos (16:9)
  {
    id: 5,
    title: "10k Dollar Final",
    aspect: "horizontal",
    videoUrl: "/assets/videos/10k DOLLAR FINAL Long Form.mp4",
    description: "Long-form storytelling edit with structured pacing and visual polish.",
  },
  {
    id: 6,
    title: "Clean VSL Edits",
    aspect: "horizontal",
    videoUrl: "/assets/videos/CLEAN VSL EDITS  Long Form.mp4",
    description: "Clean, high-converting long-form VSL edit with crisp visual hierarchy.",
  },
  {
    id: 7,
    title: "Talking Head Videos",
    aspect: "horizontal",
    videoUrl: "/assets/videos/TALKING HEAD VIDEOS  Long Form.mp4",
    description: "Engaging long-form talking head edit with B-roll, cuts, and audio clarity.",
  },
  {
    id: 8,
    title: "VSL Edits with Motion Graphic",
    aspect: "horizontal",
    videoUrl: "/assets/videos/VSL EDITS WITH MOTION GRAPHIC  Long Form.mp4",
    description: "Long-form VSL enhanced with explanatory motion graphics and kinetic visuals.",
  },
];
