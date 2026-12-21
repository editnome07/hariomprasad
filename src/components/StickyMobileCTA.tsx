import { FolderKanban, Mail } from "lucide-react";
import { MAIL_LINK } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

const StickyMobileCTA = () => {
  const scrollToProjects = () => {
    trackEvent("sticky_mobile_projects_click");
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 backdrop-blur-lg px-4 py-3 flex items-center gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.2)]">
      <a
        href={MAIL_LINK}
        onClick={() => trackEvent("sticky_mobile_mail_click")}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-medium"
      >
        <Mail size={16} />
        <span>Mail Me</span>
      </a>
      <button
        type="button"
        onClick={scrollToProjects}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card text-foreground py-2.5 text-sm font-medium"
      >
        <FolderKanban size={16} />
        <span>Projects</span>
      </button>
    </div>
  );
};

export default StickyMobileCTA;
