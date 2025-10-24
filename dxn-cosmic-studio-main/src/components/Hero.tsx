import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const { playHoverSound, playClickSound } = useSoundEffects();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const scrollToContact = () => {
    playClickSound();
    navigate("/contact");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90 animate-gradient"></div>
      
      {/* Enhanced animated particles/stars effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-glow rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent-glow rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-primary-glow rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-accent rounded-full animate-glow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-accent-glow rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-2/3 left-1/2 w-1 h-1 bg-primary-glow rounded-full animate-glow" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/4 right-1/2 w-2 h-2 bg-accent-glow rounded-full animate-float" style={{ animationDelay: '2.5s' }}></div>
      </div>

      {/* Content with enhanced animations */}
      <div className="relative z-10 container mx-auto px-4 text-center parallax">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-slide-in-from-top opacity-0 [animation-delay:0.2s]">
            {t.hero.title}
            <span className="block text-gradient mt-2 animate-slide-in-from-top opacity-0 [animation-delay:0.4s]">with DXN</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-in opacity-0 [animation-delay:0.6s]">
            {t.hero.subtitle}
          </p>

          <div className="pt-4 animate-scale-in opacity-0 [animation-delay:0.8s]">
            <Button 
              variant="hero" 
              size="lg"
              onClick={scrollToContact}
              onMouseEnter={playHoverSound}
              className="text-lg px-8 py-6 h-auto group"
            >
              {t.hero.cta}
              <ArrowDown className="ml-2 h-5 w-5 animate-bounce group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
