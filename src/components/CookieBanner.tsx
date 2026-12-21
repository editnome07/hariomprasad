import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import LegalModal from "@/components/LegalModal";
import { getCookieConsent, setCookieConsent } from "@/lib/analytics";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    if (getCookieConsent() === null) {
      setVisible(true);
    }
  }, []);

  if (!visible && !showPrivacy) return null;

  const handleChoice = (choice: "accepted" | "declined") => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 rounded-xl border border-border bg-card/95 backdrop-blur-xl p-5 shadow-2xl animate-fade-in-up"
        >
          <div className="flex items-start gap-3">
            <Cookie className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-3">
              <p className="text-sm text-foreground/80 leading-relaxed">
                We use cookies for essential preferences and optional analytics to improve this portfolio. Read our{" "}
                <button
                  type="button"
                  onClick={() => setShowPrivacy(true)}
                  className="text-primary underline hover:text-primary/80"
                >
                  Privacy Policy
                </button>
                .
              </p>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => handleChoice("accepted")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleChoice("declined")}
                >
                  Decline
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <LegalModal docType={showPrivacy ? "privacy" : null} onClose={() => setShowPrivacy(false)} />
    </>
  );
};

export default CookieBanner;
