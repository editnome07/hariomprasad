import { ArrowDownRight, Play } from "lucide-react";

const HeroMonitor = () => {
  const scrollToProjects = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      onClick={scrollToProjects}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          scrollToProjects();
        }
      }}
      aria-label="Jump to Projects section"
      className="relative h-full w-full rounded-xl overflow-hidden group z-10 border border-border bg-card/90 dark:bg-[#08090d]/90 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.65)] cursor-pointer transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,85,254,0.18)] flex flex-col justify-between p-4 sm:p-5 select-none"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,85,254,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(0,85,254,0.16),transparent_65%)] pointer-events-none" />

      {/* Top NLE Monitor Header */}
      <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-xs font-mono text-foreground/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          <span className="tracking-widest uppercase text-foreground/85">Program • Sequence 01</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline px-2 py-0.5 rounded bg-secondary border border-border text-foreground/60">
            4K • 24 FPS
          </span>
          <span className="text-primary font-medium">00:01:24:12</span>
        </div>
      </div>

      {/* Center Viewfinder & Safe Area */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center py-4">
        {/* Corner Viewfinder Brackets */}
        <div className="absolute inset-x-6 inset-y-1 pointer-events-none">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-foreground/25" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-foreground/25" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-foreground/25" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-foreground/25" />
        </div>

        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 dark:bg-primary/15 border border-primary/40 text-primary flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 shadow-[0_0_25px_rgba(0,85,254,0.2)]">
          <Play size={18} className="fill-current ml-0.5" />
        </div>

        <p className="font-display text-base sm:text-lg font-medium tracking-wide text-foreground">
          Reels &amp; Long-Form Edits
        </p>
        <span className="mt-1 inline-flex items-center gap-1 text-xs text-foreground/60 group-hover:text-primary transition-colors">
          Explore 8 Projects <ArrowDownRight size={13} />
        </span>
      </div>

      {/* Bottom Mini Timeline Strip */}
      <div className="relative z-10 space-y-1.5 pt-2 border-t border-border">
        {/* Video Track */}
        <div className="flex items-center gap-1.5 h-3">
          <span className="text-[9px] font-mono text-foreground/45 w-4 shrink-0">V1</span>
          <div className="flex-1 flex items-center gap-1 h-full">
            <div className="h-full w-[28%] rounded-sm bg-primary/30 border border-primary/45" />
            <div className="h-full w-[18%] rounded-sm bg-foreground/10 border border-foreground/15" />
            <div className="h-full w-[32%] rounded-sm bg-primary/20 border border-primary/35" />
            <div className="h-full w-[22%] rounded-sm bg-foreground/10 border border-foreground/15" />
          </div>
        </div>
        {/* Audio Track */}
        <div className="flex items-center gap-1.5 h-3">
          <span className="text-[9px] font-mono text-foreground/45 w-4 shrink-0">A1</span>
          <div className="flex-1 flex items-center gap-1 h-full">
            <div className="h-full w-[45%] rounded-sm bg-emerald-500/20 border border-emerald-500/35" />
            <div className="h-full w-[55%] rounded-sm bg-emerald-500/15 border border-emerald-500/30" />
          </div>
        </div>
        {/* Playhead Marker */}
        <div className="absolute top-0 bottom-0 left-[46%] w-[1.5px] bg-red-500/90 shadow-[0_0_8px_rgba(239,68,68,0.8)] pointer-events-none" />
      </div>
    </div>
  );
};

export default HeroMonitor;
