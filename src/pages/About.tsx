import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { 
  MonitorPlay, 
  Wand2,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAIL_LINK } from "@/lib/contact";

const skillsList = [
  { name: "Premiere Pro", logo: "/logos/premiere-pro.png", icon: null },
  { name: "After Effects", logo: "/logos/after-effects.png", icon: null },
  { name: "Motion Graphics", logo: null, icon: MonitorPlay },
  { name: "Color Grading", logo: null, icon: Wand2 },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <PageMeta
        title="About | Hariom - Video Editor Portfolio"
        description="Learn about Hariom, a video editor specializing in Premiere Pro, After Effects, motion graphics, and color grading."
      />
      <Navbar />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Colorful Image Frame */}
            <div className="relative opacity-0 animate-slide-in-right lg:order-2">
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-2xl" />
                <div className="relative h-full rounded-2xl overflow-hidden border-4 border-primary/50 bg-card shadow-[0_0_40px_rgba(0,85,254,0.3)]">
                  <img
                    src="/assets/hariom.png"
                    alt="Hariom - Professional video editor"
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-700 scale-105 hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="animate-fade-in-up lg:order-1 space-y-10">
              <div className="max-w-[58ch]">
                <h1 className="font-display text-5xl md:text-6xl font-medium leading-[1.1] mb-8 tracking-tight text-foreground">
                  Hi, I am <br />
                  <span className="editorial-highlight">Hariom.</span>
                </h1>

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

              <div className="pt-6">
                <a href={MAIL_LINK}>
                  <Button className="rounded-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-base transition-all gap-2">
                    <Mail size={18} />
                    <span>Mail Me</span>
                  </Button>
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;