import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const { playHoverSound, playClickSound } = useSoundEffects();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    playClickSound();
    navigate("/contact");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer ref={footerRef} className="border-t border-border py-12 px-4 parallax">
      <div className="container mx-auto max-w-6xl">
        <div className={`grid md:grid-cols-3 gap-8 mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gradient">DXN</h3>
            <p className="text-muted-foreground">
              Creating professional websites tailored to your needs.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Home
              </button>
              <button
                onClick={scrollToContact}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                onMouseEnter={playHoverSound}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 inline-block"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="#"
                onMouseEnter={playHoverSound}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 inline-block"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="#"
                onMouseEnter={playHoverSound}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 inline-block"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="mailto:dxndenis21@gmail.com"
                onMouseEnter={playHoverSound}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 inline-block"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className={`text-center py-8 border-t border-border ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          <p className="text-lg mb-4 text-muted-foreground">
            Ready to start your project?
          </p>
          <Button 
            variant="hero"
            onClick={scrollToContact}
            onMouseEnter={playHoverSound}
            className="group"
          >
            {t.stickyCta}
          </Button>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {currentYear} DXN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
