import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { PrivacyContent } from "@/components/LegalModal";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <PageMeta
        title="Privacy Policy | Hariom - Video Editor Portfolio"
        description="Privacy Policy explaining how Hariom's Video Editor Portfolio handles email inquiries, cookies, and optional analytics."
      />
      <Navbar />

      <main className="flex-1 container mx-auto px-6 max-w-4xl pt-32 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-display text-4xl md:text-5xl font-medium mb-4">Privacy Policy</h1>
        <p className="text-sm text-foreground/50 mb-10">Last updated: December 21, 2026</p>

        <PrivacyContent />
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
