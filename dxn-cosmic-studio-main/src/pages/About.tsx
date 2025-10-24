import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { Target, Heart, Zap } from "lucide-react";

const About = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen py-32 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">{t.about.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground">{t.about.subtitle}</p>
        </div>

        <div className={`space-y-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-4">My Story</h2>
                <p className="text-muted-foreground leading-relaxed">{t.about.story}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent/10">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-4">My Mission</h2>
                <p className="text-muted-foreground leading-relaxed">{t.about.mission}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary-glow/10">
                <Zap className="h-8 w-8 text-primary-glow" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-4">Why Choose DXN?</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Affordable pricing for quality work
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Direct communication with no middlemen
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Modern, responsive designs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Fast turnaround times
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Personal attention to every project
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={`text-center mt-12 ${isVisible ? "animate-fade-in" : "opacity-0"}`} style={{ animationDelay: "0.4s" }}>
          <Button variant="hero" size="lg" onClick={() => navigate("/contact")}>
            {t.contact.title}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;
