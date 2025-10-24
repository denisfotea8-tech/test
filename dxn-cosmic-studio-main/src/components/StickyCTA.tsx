import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 50% of viewport height
      if (window.scrollY > window.innerHeight * 0.5 && !isDismissed) {
        setIsVisible(true);
      } else if (window.scrollY <= window.innerHeight * 0.5) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const scrollToContact = () => {
    navigate("/contact");
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  if (isDismissed) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-20 opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative bg-card border border-primary/30 rounded-lg shadow-glow p-4 max-w-sm backdrop-blur-sm">
        <button
          onClick={handleDismiss}
          className="absolute -top-2 -right-2 bg-secondary rounded-full p-1 hover:bg-primary/20 transition-colors"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="text-sm mb-3 text-foreground">
          Ready to build your dream website?
        </p>
        <Button
          variant="hero"
          size="sm"
          onClick={scrollToContact}
          className="w-full"
        >
          {t.stickyCta}
        </Button>
      </div>
    </div>
  );
};

export default StickyCTA;
