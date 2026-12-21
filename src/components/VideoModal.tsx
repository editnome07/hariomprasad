import { useEffect, useRef, useState } from "react";
import { Film, X, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title?: string;
  description?: string;
  category?: string;
  roles?: string[];
  aspectRatio?: "vertical" | "horizontal";
}

const VideoModal = ({ isOpen, onClose, videoUrl, title, description, category, roles, aspectRatio = "vertical" }: VideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
    if (isOpen && videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(e => console.log("Playback blocked:", e));
    }
  }, [isOpen, videoUrl]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 animate-fade-in overflow-y-auto">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative w-full max-w-5xl h-full md:h-auto md:max-h-[90vh] bg-neutral-950 border-0 md:border md:border-white/10 rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Media Section */}
        <div className={`relative w-full ${aspectRatio === "horizontal" ? "md:w-[62%]" : "md:w-[45%]"} bg-black flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10 shrink-0 min-h-[40vh] overflow-hidden`}>
          <div className="absolute top-8 right-6 z-50 md:hidden">
            <button onClick={onClose} className="p-2 bg-black/50 rounded-full text-white backdrop-blur-md border border-white/10"><X size={24} /></button>
          </div>
          
          {videoUrl && !videoError ? (
            <video 
              ref={videoRef}
              src={encodeURI(videoUrl)} 
              className="h-full w-full object-contain" 
              controls 
              playsInline
              onError={() => setVideoError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 p-8 text-center text-white/40">
              <Film className="w-12 h-12 stroke-[1.5]" />
              <p className="text-sm">Video placeholder — attach file at <code className="text-white/60">{videoUrl}</code></p>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col min-h-0 bg-neutral-900/50">
          <div className="hidden md:flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="font-display text-xl font-bold pr-4">{title}</h2>
            <button onClick={onClose} className="hover:text-primary transition-colors p-1"><X size={24} /></button>
          </div>

          <ScrollArea className="flex-1 p-6 md:p-10">
            <div className="space-y-8 pb-10">
              <div className="md:hidden mt-4">
                <h2 className="font-display text-2xl font-bold mb-2">{title}</h2>
              </div>

              {category && (
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary hover:bg-primary text-white border-0">{category}</Badge>
                </div>
              )}

              {description && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Overview</h4>
                  <p className="text-neutral-400 leading-relaxed text-lg">
                    {description}
                  </p>
                </div>
              )}

              {roles && roles.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Post-Production Scope</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {roles.map((role) => (
                      <div key={role} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                        <Wrench size={16} className="text-primary" />
                        <span className="text-sm text-neutral-300">{role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;