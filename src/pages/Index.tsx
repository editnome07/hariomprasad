import { useState } from "react";
import { Mail, MonitorPlay, Wand2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMonitor from "@/components/HeroMonitor";
import ProjectCard from "@/components/ProjectCard";
import VideoModal from "@/components/VideoModal";
import PageMeta from "@/components/PageMeta";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { Button } from "@/components/ui/button";
import { projects, ProjectItem } from "@/data/projects";
import { MAIL_LINK } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const skillsList = [
  { name: "Premiere Pro", logo: "/logos/premiere-pro.png", icon: null },
  { name: "After Effects", logo: "/logos/after-effects.png", icon: null },
  { name: "Motion Graphics", logo: null, icon: MonitorPlay },
  { name: "Color Grading", logo: null, icon: Wand2 },
];

const Index = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Hariom | Video Editor Portfolio"
        description="Portfolio of Hariom — crafting high-retention reels, long-form YouTube edits, motion graphics, and color grading."
      />
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            
            {/* Left Column */}
            <div className="w-full lg:w-[55%] space-y-8 mt-10 lg:mt-0 relative z-20">
              
              {/* Headline */}
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5rem] font-medium leading-[1.05] tracking-tight text-foreground opacity-0 animate-fade-in-up animation-delay-700">
                Video Editor.
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-foreground/75 max-w-lg leading-[1.6] tracking-[-0.01em] opacity-0 animate-fade-in animation-delay-1000">
                I edit short-form and long-form videos <br className="hidden sm:inline" />
                that people <span className="text-foreground font-medium">watch to the end.</span>
              </p>
              
              {/* CTA */}
              <div className="pt-2 flex flex-wrap items-center gap-3 opacity-0 animate-fade-in animation-delay-1000">
                <a href={MAIL_LINK} onClick={() => trackEvent("hero_mail_click")}>
                  <Button className="rounded-lg px-6 py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-base shadow-[0_0_20px_rgba(0,85,254,0.3)] transition-all gap-2">
                    <Mail size={18} />
                    <span>Mail Me</span>
                  </Button>
                </a>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
                  className="rounded-lg px-6 py-6 font-medium text-base"
                >
                  Explore Projects
                </Button>
              </div>

              {/* Software Icons Row */}
              <div className="flex items-center gap-4 pt-10 opacity-0 animate-fade-in animation-delay-1000">
                {/* Premiere Pro */}
                <div className="w-14 h-14 rounded-2xl bg-[#000028]/80 backdrop-blur-md border border-border flex items-center justify-center shadow-lg relative overflow-hidden group">
                  <img
                    src="/logos/premiere-pro.png"
                    alt="Adobe Premiere Pro"
                    className="w-9 h-9 object-contain relative z-10 group-hover:scale-110 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#9999ff]/20 to-transparent pointer-events-none"></div>
                </div>

                {/* After Effects */}
                <div className="w-14 h-14 rounded-2xl bg-[#000028]/80 backdrop-blur-md border border-border flex items-center justify-center shadow-lg relative overflow-hidden group">
                  <img
                    src="/logos/after-effects.png"
                    alt="Adobe After Effects"
                    className="w-9 h-9 object-contain relative z-10 group-hover:scale-110 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#9999ff]/20 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Right Column: Media Box & Crosshairs */}
            <div className="w-full lg:w-[45%] relative opacity-0 animate-slide-in-right animation-delay-700">
              <div className="relative w-full aspect-video max-w-2xl ml-auto">
                
                {/* Thin Crosshair Lines */}
                <div className="absolute top-0 left-12 w-[150%] h-[1px] bg-border -translate-x-full hidden md:block"></div>
                <div className="absolute top-12 left-0 w-[1px] h-[150%] bg-border -translate-y-full hidden md:block"></div>
                
                {/* Program Monitor Frame */}
                <HeroMonitor />

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="portfolio" className="py-32 relative z-10 border-t border-border bg-background/50 backdrop-blur-md">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16 text-center md:text-left">
            <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">Projects</h2>
            <p className="text-foreground/50 text-lg">Selected reels and long-form video edits.</p>
          </div>

          {/* 8-Video Grid: 4 Reels (9:16) + 4 Long Form (16:9) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={cn(
                  "w-full",
                  project.aspect === "horizontal" ? "sm:col-span-2 lg:col-span-2" : "col-span-1"
                )}
              >
                <ProjectCard
                  title={project.title}
                  videoUrl={project.videoUrl}
                  thumbnail={project.thumbnail}
                  aspectRatio={project.aspect}
                  onClick={() => setSelectedProject(project)}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 relative z-10 border-t border-border bg-secondary/30">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Colorful Image Frame */}
            
              <div className="relative lg:order-2">
                <div className="relative aspect-[4/5] max-w-md mx-auto">
                  <img
                    src="/assets/hariom.png"
                    alt="Hariom - Professional video editor"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>


            {/* Bio Content */}
            <div className="lg:order-1 space-y-10">
              <div className="max-w-[58ch]">
                <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.1] mb-8 tracking-tight text-foreground">
                  Hi, I am <br />
                  <span className="editorial-highlight">Hariom.</span>
                </h2>

                <div className="space-y-6">
                  <p className="text-xl sm:text-[1.35rem] text-foreground font-normal leading-snug tracking-tight border-l-2 border-primary pl-5">
                    I edit so people feel something, not just so it looks good.
                  </p>

                  <div className="space-y-4 text-foreground/75 text-base sm:text-[1.0625rem] leading-[1.75]">
                    <p>
                      I’m a video editor with a year and a half of professional experience, working with creators and brands on talking-head videos: YouTube, reels, and educational content where one person speaks to the camera.
                    </p>
                    <p>
                      When a video is one person talking, the edit is the show. I tighten the delivery, shape the pacing, and add just enough visuals to keep the eye moving, so the message lands and people stay to the end.
                    </p>
                    <p>
                      Before editing, I designed hospitality spaces. It still shapes how I cut: I think about flow, framing, and where the viewer’s eye goes next.
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="pt-8 border-t border-border">
                 <h3 className="font-display text-lg text-foreground/90 font-medium mb-6">
                    Technical Expertise
                 </h3>
                 <div className="grid grid-cols-2 gap-4">
                    {skillsList.map((skill) => (
                      <div 
                        key={skill.name} 
                        className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors shadow-sm"
                      >
                        {skill.logo ? (
                          <img src={skill.logo} alt={skill.name} className="w-5 h-5 object-contain shrink-0" />
                        ) : (
                          skill.icon && <skill.icon size={16} className="text-primary shrink-0" />
                        )}
                        <span className="text-sm font-medium text-foreground/80">{skill.name}</span>
                      </div>
                    ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <VideoModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        videoUrl={selectedProject?.videoUrl}
        title={selectedProject?.title}
        description={selectedProject?.description}
        roles={selectedProject?.roles}
        aspectRatio={selectedProject?.aspect}
      />
      <StickyMobileCTA />
      <Footer />
    </div>
  );
};

export default Index;