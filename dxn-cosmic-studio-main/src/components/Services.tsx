import { Code, Palette, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { playHoverSound, playClickSound } = useSoundEffects();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const scrollToContact = () => {
    playClickSound();
    navigate("/contact");
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Code,
      title: t.services.customDev.title,
      description: t.services.customDev.desc,
    },
    {
      icon: Palette,
      title: t.services.modernDesign.title,
      description: t.services.modernDesign.desc,
    },
    {
      icon: Zap,
      title: t.services.fastDelivery.title,
      description: t.services.fastDelivery.desc,
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 px-4 relative parallax">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">{t.services.title}</span> for Your Needs
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              onMouseEnter={playHoverSound}
              className={`bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:scale-105 hover:-translate-y-2 group cursor-pointer ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <service.icon className="h-12 w-12 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-gradient transition-all duration-300">{service.title}</h3>
              <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{service.description}</p>
            </div>
          ))}
        </div>

        <div className={`text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <Button 
            variant="hero" 
            size="lg"
            onClick={scrollToContact}
            onMouseEnter={playHoverSound}
            className="text-lg px-8 py-6 h-auto group"
          >
            {t.services.cta}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
