import { useEffect } from "react";
import { useLenis } from "@studio-freight/react-lenis";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CONTACT_EMAIL, MAIL_LINK } from "@/lib/contact";

export type LegalDocType = "privacy" | "terms" | null;

export const PrivacyContent = () => (
  <div className="space-y-6 text-sm sm:text-base text-foreground/80 leading-relaxed">
    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">1. Information We Collect</h3>
      <p>
        When you email us directly regarding a video editing project, we receive your email address and any project
        details you choose to share so we can respond to your inquiry.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">2. Cookies &amp; Analytics</h3>
      <p>
        We store your theme preference (dark or light mode) and cookie consent choice in your browser&apos;s local
        storage. Optional analytics are only activated if you click &ldquo;Accept&rdquo; on the cookie banner.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">3. How We Use Information</h3>
      <p>
        Your contact details are used solely to communicate regarding video editing services and project
        collaborations. We do not sell or rent your personal information to third parties.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">4. Contact</h3>
      <p>
        For privacy questions or data removal requests, email{" "}
        <a href={MAIL_LINK} className="text-primary underline hover:text-primary/80">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>
  </div>
);

export const TermsContent = () => (
  <div className="space-y-6 text-sm sm:text-base text-foreground/80 leading-relaxed">
    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">1. Portfolio Content</h3>
      <p>
        All video edits, motion graphics, thumbnails, and branding assets showcased on this website are for
        demonstration of post-production work and may not be redistributed or resold without permission.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">2. Project Inquiries &amp; Engagements</h3>
      <p>
        Sending an inquiry via email does not create a binding contract. Project scope, deliverables, revision rounds,
        timelines, and fees are agreed upon separately in writing before work begins.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">3. Limitation of Liability</h3>
      <p>
        This website is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any indirect
        or incidental damages arising from the use of this site.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-display text-lg font-medium text-foreground">4. Contact</h3>
      <p>
        Questions about these terms may be sent to{" "}
        <a href={MAIL_LINK} className="text-primary underline hover:text-primary/80">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>
  </div>
);

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const LegalModal = ({ docType, onClose }: LegalModalProps) => {
  const isPrivacy = docType === "privacy";
  const isOpen = docType !== null;
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [isOpen, lenis]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        data-lenis-prevent
        className="max-w-2xl max-h-[85vh] flex flex-col p-0 overflow-hidden bg-card border-border"
      >
        <DialogHeader className="p-6 pb-4 border-b border-border shrink-0">
          <DialogTitle className="font-display text-2xl font-medium">
            {isPrivacy ? "Privacy Policy" : "Terms of Service"}
          </DialogTitle>
          <DialogDescription>
            Last updated: December 21, 2026
          </DialogDescription>
        </DialogHeader>
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6"
        >
          {isPrivacy ? <PrivacyContent /> : <TermsContent />}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LegalModal;
