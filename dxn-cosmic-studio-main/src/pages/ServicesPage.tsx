import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { Palette, Briefcase, ShoppingCart, Zap } from "lucide-react";

const ServicesPage = () => {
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

  const services = [
    {
      icon: Palette,
      title: t.servicesPage.customWebsite.title,
      description: t.servicesPage.customWebsite.desc,
      color: "primary",
    },
    {
      icon: Briefcase,
      title: t.servicesPage.business.title,
      description: t.servicesPage.business.desc,
      color: "accent",
    },
    {
      icon: ShoppingCart,
      title: t.servicesPage.ecommerce.title,
      description: t.servicesPage.ecommerce.desc,
      color: "primary-glow",
    },
    {
      icon: Zap,
      title: t.servicesPage.fastDev.title,
      description: t.servicesPage.fastDev.desc,
      color: "accent-glow",
    },
  ];

  return (
    <section ref={sectionRef} className="min-h-screen py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">{t.servicesPage.title}</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:scale-105 group ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="mb-6 transition-transform duration-300 group-hover:scale-110">
                <service.icon className={`h-14 w-14 text-${service.color}`} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-gradient transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6 group-hover:text-foreground transition-colors duration-300">
                {service.description}
              </p>
              <Button
                variant="outline"
                onClick={() => navigate("/contact")}
                className="group-hover:border-primary group-hover:text-primary transition-all duration-300"
              >
                {t.servicesPage.cta}
              </Button>
            </div>
          ))}
        </div>

        <div className={`text-center ${isVisible ? "animate-fade-in" : "opacity-0"}`} style={{ animationDelay: "0.6s" }}>
          <Button variant="hero" size="lg" onClick={() => navigate("/contact")}>
            {t.contact.title}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
