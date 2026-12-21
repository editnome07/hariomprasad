import { useRef, useState, MouseEvent } from "react";
import { Film, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  category?: string;
  videoUrl: string;
  thumbnail?: string;
  onClick: () => void;
  index: number;
  aspectRatio?: "vertical" | "horizontal";
}

const ProjectCard = ({ 
  title, 
  category, 
  videoUrl, 
  thumbnail, 
  onClick, 
  index, 
  aspectRatio = "vertical" 
}: ProjectCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const hasThumbnail = !!thumbnail && !imgError;
  const isLocalVideo = !!videoUrl && !videoError;

  const handleMouseEnter = () => {
    setIsHovered(true);
    const video = videoRef.current;
    if (video && isLocalVideo) {
      video.muted = true; 
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {}); // Autoplay fails safely
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const video = videoRef.current;
    if (video) video.pause();
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !cardRef.current || !isLocalVideo) return;
    if (isNaN(videoRef.current.duration) || !videoRef.current.duration) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(1, x / width));
    videoRef.current.currentTime = videoRef.current.duration * percentage;
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative rounded-xl overflow-hidden cursor-pointer",
        "bg-[#0d0d0d] border border-white/5 transition-all duration-500",
        "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,85,254,0.15)] hover:-translate-y-1",
        "opacity-0 animate-fade-in-up",
        aspectRatio === "vertical" ? "aspect-[9/16]" : "aspect-video"
      )}
      style={{ animationDelay: `${Math.min(index * 100, 600)}ms` }}
    >
      {hasThumbnail && (
        <img
          src={thumbnail}
          alt={title}
          onError={() => setImgError(true)}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out",
            isHovered && isLocalVideo ? "opacity-0 scale-105" : "opacity-80 scale-100"
          )}
        />
      )}

      {!hasThumbnail && !isLocalVideo && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-900 via-[#0d0d0d] to-neutral-950 text-white/30">
          <Film className="w-10 h-10 stroke-[1.5]" />
          <span className="text-xs uppercase tracking-[0.2em]">
            {aspectRatio === "vertical" ? "9:16 Reel" : "16:9 Long Form"}
          </span>
        </div>
      )}

      {isLocalVideo && (
        <video
          ref={videoRef}
          src={`${encodeURI(videoUrl)}#t=0.5`}
          preload="metadata"
          muted
          playsInline
          loop={false}
          onError={() => setVideoError(true)}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
            hasThumbnail ? (isHovered ? "opacity-100" : "opacity-0") : "opacity-90 group-hover:opacity-100"
          )}
        />
      )}

      {/* Elegant Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
      
      {/* Play Button Indicator */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 transform transition-all duration-500 ease-out opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100">
          <Play size={20} className="text-white fill-white ml-1" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500 pointer-events-none">
        {category && (
          <span className="inline-block text-[10px] font-medium tracking-widest uppercase text-primary mb-3">
            {category}
          </span>
        )}
        
        <h3 className={cn(
          "font-display font-medium text-white/90 leading-snug",
          aspectRatio === "vertical" ? "text-lg" : "text-xl md:text-2xl"
        )}>
          {title}
        </h3>

        {/* Minimal Progress Line */}
        <div className="mt-4 overflow-hidden h-0 group-hover:h-4 transition-all duration-500 opacity-0 group-hover:opacity-100">
          <div className="w-full h-[2px] bg-white/10 rounded-full mt-2">
             <div className="h-full bg-primary animate-pulse w-full origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;