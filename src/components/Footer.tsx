import { useState } from "react";
import { Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import LegalModal, { LegalDocType } from "@/components/LegalModal";
import { CONTACT_EMAIL, MAIL_LINK } from "@/lib/contact";

const socialLinks = [
  { name: "Email", icon: Mail, href: MAIL_LINK },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/editnome07/" },
];

const Footer = () => {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <footer id="contact-footer" className="relative bg-secondary border-t border-border pb-20 md:pb-0">
      <div className="container mx-auto px-6 py-20 max-w-7xl">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-6 text-foreground">
            Ready to <span className="text-primary">elevate</span> your brand?
          </h2>
          <p className="text-foreground/60 text-lg mb-8">
            Let&apos;s collaborate to build high-end visual experiences that connect and convert.
          </p>
          <a href={MAIL_LINK}>
            <Button size="lg" className="rounded-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base transition-all duration-300 shadow-[0_0_20px_rgba(0,85,254,0.2)] gap-2">
              <Mail size={18} />
              <span>Mail Me</span>
            </Button>
          </a>
          <p className="mt-5 text-xs text-foreground/60">
            <a href={MAIL_LINK} className="hover:text-primary transition-colors">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-border gap-6">
          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/50 hover:text-primary transition-colors duration-300"
                aria-label={social.name}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6 text-sm text-foreground/60">
            <button
              type="button"
              onClick={() => setLegalDoc("privacy")}
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc("terms")}
              className="hover:text-primary transition-colors"
            >
              Terms of Service
            </button>
          </div>
          
          <div className="text-foreground/50 text-sm">
            <span>© {new Date().getFullYear()} Hariom. All rights reserved.</span>
          </div>
        </div>
      </div>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
};

export default Footer;