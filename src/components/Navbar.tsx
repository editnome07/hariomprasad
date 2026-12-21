import { useState, useEffect } from "react";
import { Mail, Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAIL_LINK } from "@/lib/contact";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Projects", href: "/#portfolio" },
  { name: "About", href: "/#about" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "glass-panel border-b border-border py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          
          <div className="flex items-center">
            <a href="/#home" className="relative z-10 flex items-center shrink-0">
              {/* Forced invert because background is always dark */}
              <img 
                src="/assets/signature.png" 
                alt="Hariom Signature" 
                className="h-10 md:h-12 w-auto object-contain dark:invert hover:opacity-80 transition-all duration-300"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </a>

            <div className="hidden md:block w-px h-6 bg-border mx-8"></div>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2.5 rounded-lg border border-border bg-card/60 text-foreground/80 hover:text-foreground hover:border-primary/50 transition-colors"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href={MAIL_LINK}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 shadow-[0_0_15px_rgba(0,85,254,0.3)] transition-all duration-300"
            >
              <Mail size={16} />
              <span>Mail Me</span>
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 rounded-lg border border-border bg-card/60 text-foreground"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-foreground p-1"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className={cn(
          "md:hidden absolute top-full left-0 w-full glass-panel overflow-hidden transition-all duration-300 ease-in-out border-b border-border", 
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0 border-transparent"
        )}>
          <div className="flex flex-col gap-6 p-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={MAIL_LINK}
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex justify-center items-center gap-2 px-6 py-3 mt-4 text-base font-medium text-primary-foreground bg-primary rounded-lg"
            >
              <Mail size={18} />
              <span>Mail Me</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;