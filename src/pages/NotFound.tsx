import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <PageMeta
        title="404 - Page Not Found | Hariom"
        description="The page you requested could not be found on Hariom's Video Editor Portfolio."
      />
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-6">
        <div className="text-center space-y-6 max-w-lg rounded-2xl border border-border bg-card/80 backdrop-blur-md p-8 sm:p-12 shadow-xl animate-fade-in-up">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary">Error 404</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-foreground">Page Not Found</h1>
          <p className="text-base text-foreground/60">
            The page <span className="font-mono text-foreground/80">{location.pathname}</span> doesn&apos;t exist or has been moved.
          </p>
          <div className="pt-2">
            <Link to="/">
              <Button className="rounded-lg px-6 py-5 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <ArrowLeft size={16} />
                <span>Return to Home</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
