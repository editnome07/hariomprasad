import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import VideoModal from "@/components/VideoModal";
import PageMeta from "@/components/PageMeta";
import { projects, ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const Portfolio = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Projects | Hariom - Video Editor Portfolio"
        description="Browse Hariom's 8 featured video editing projects including 4 short-form reels and 4 long-form edits."
      />
      <Navbar />
      
      <section className="pt-32 pb-20 container mx-auto px-6 max-w-7xl">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-foreground/50 hover:text-foreground transition-colors mb-12 animate-fade-in"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <div className="text-center">
          <h1 className="font-display text-5xl md:text-6xl font-medium mb-6 animate-fade-in-up">
            Projects
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto mb-16 animate-fade-in animation-delay-200">
            Selected reels and long-form video edits.
          </p>
        </div>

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
      <Footer />
    </div>
  );
};

export default Portfolio;