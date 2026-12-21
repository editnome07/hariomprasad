import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, MAIL_LINK } from "@/lib/contact";

const ThankYou = () => {
  const location = useLocation();
  const state = (location.state as { name?: string; projectType?: string } | null) ?? null;

  return (
    <div className="min-h-screen flex flex-col">
      <PageMeta
        title="Thank You | Hariom - Video Editor Portfolio"
        description="Thank you for reaching out to Hariom. Your video editing inquiry has been received."
      />
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-6">
        <div className="max-w-xl w-full text-center space-y-6 rounded-2xl border border-border bg-card/80 backdrop-blur-md p-8 sm:p-12 shadow-xl animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center mx-auto text-primary">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-medium text-foreground">
            Thank You{state?.name ? `, ${state.name}` : ""}.
          </h1>

          <p className="text-foreground/70 text-base sm:text-lg leading-relaxed">
            Your {state?.projectType ? `${state.projectType} ` : ""}inquiry has been received. You can also reach me directly at{" "}
            <a href={MAIL_LINK} className="text-primary underline hover:text-primary/80">
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/">
              <Button className="rounded-lg px-6 py-5 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <ArrowLeft size={16} />
                <span>Back to Home</span>
              </Button>
            </Link>
            <a href={MAIL_LINK}>
              <Button variant="outline" className="rounded-lg px-6 py-5 gap-2">
                <Mail size={16} />
                <span>Open Mail App</span>
              </Button>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ThankYou;
