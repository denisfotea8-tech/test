import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ro";

interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  services: {
    title: string;
    subtitle: string;
    customDev: { title: string; desc: string };
    modernDesign: { title: string; desc: string };
    fastDelivery: { title: string; desc: string };
    cta: string;
  };
  about: {
    title: string;
    subtitle: string;
    story: string;
    mission: string;
  };
  servicesPage: {
    title: string;
    customWebsite: { title: string; desc: string };
    business: { title: string; desc: string };
    ecommerce: { title: string; desc: string };
    fastDev: { title: string; desc: string };
    cta: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewProject: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    businessType: string;
    projectDetails: string;
    budget: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: {
    rights: string;
    tagline: string;
  };
  stickyCta: string;
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      title: "Get Your Professional Website",
      subtitle: "Tell me what you need and I'll create a custom solution for you",
      cta: "Contact Me for a Quote",
    },
    services: {
      title: "Custom Solutions",
      subtitle: "I build websites tailored to your needs. Tell me your inspiration, requirements, and budget, and I will create a custom offer just for you.",
      customDev: {
        title: "Custom Development",
        desc: "Tailored websites built to match your exact specifications and vision.",
      },
      modernDesign: {
        title: "Modern Design",
        desc: "Beautiful, responsive designs that work flawlessly on all devices.",
      },
      fastDelivery: {
        title: "Fast Delivery",
        desc: "Quick turnaround times without compromising on quality.",
      },
      cta: "Contact Me for a Custom Quote",
    },
    about: {
      title: "About DXN",
      subtitle: "Your Partner in Digital Excellence",
      story: "DXN is a young, independent web creator dedicated to delivering professional, custom-built websites at affordable prices. With a focus on modern design, quality craftsmanship, and attention to detail, I help businesses and individuals establish their online presence with stunning, high-performance websites.",
      mission: "My mission is simple: to make professional web design accessible to everyone. Whether you're a startup, small business, or creative professional, you deserve a website that reflects your brand and engages your audience. I work closely with each client to understand their vision and bring it to life with precision and passion.",
    },
    servicesPage: {
      title: "What I Offer",
      customWebsite: {
        title: "Custom Website Design",
        desc: "Fully personalized websites built from scratch to match your brand identity, business goals, and target audience. Every detail is crafted with care.",
      },
      business: {
        title: "Business & Portfolio Sites",
        desc: "Professional websites for businesses, freelancers, and creatives. Showcase your work, services, and story in a modern, engaging way.",
      },
      ecommerce: {
        title: "E-commerce Solutions",
        desc: "Powerful online stores with secure payment integration, product management, and smooth user experience to help you sell more.",
      },
      fastDev: {
        title: "Fast Delivery",
        desc: "Quick project turnaround without sacrificing quality. I understand the importance of deadlines and deliver results on time.",
      },
      cta: "Request a Custom Quote",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Explore some of my recent work and see what's possible",
      viewProject: "View Project",
    },
    contact: {
      title: "Let's Work Together",
      subtitle: "Tell me about your project and I'll create a custom quote just for you",
      name: "Your Name",
      email: "Your Email",
      businessType: "Business Type",
      projectDetails: "Project Details",
      budget: "Budget Range",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Failed to send message. Please try again.",
    },
    footer: {
      rights: "All rights reserved.",
      tagline: "Building digital experiences that inspire.",
    },
    stickyCta: "Contact Me for Your Custom Website",
  },
  ro: {
    nav: {
      home: "Acasă",
      about: "Despre",
      services: "Servicii",
      projects: "Proiecte",
      contact: "Contact",
    },
    hero: {
      title: "Obține Site-ul Tău Profesional",
      subtitle: "Spune-mi ce ai nevoie și voi crea o soluție personalizată pentru tine",
      cta: "Contactează-mă pentru o Ofertă",
    },
    services: {
      title: "Soluții Personalizate",
      subtitle: "Construiesc site-uri adaptate nevoilor tale. Spune-mi inspirația, cerințele și bugetul tău, și voi crea o ofertă personalizată pentru tine.",
      customDev: {
        title: "Dezvoltare Personalizată",
        desc: "Site-uri construite la comandă pentru a se potrivi exact specificațiilor și viziunii tale.",
      },
      modernDesign: {
        title: "Design Modern",
        desc: "Design-uri frumoase și responsive care funcționează perfect pe toate dispozitivele.",
      },
      fastDelivery: {
        title: "Livrare Rapidă",
        desc: "Timp de execuție rapid fără a compromite calitatea.",
      },
      cta: "Contactează-mă pentru o Ofertă Personalizată",
    },
    about: {
      title: "Despre DXN",
      subtitle: "Partenerul Tău în Excelență Digitală",
      story: "DXN este un creator web tânăr și independent, dedicat livrării de site-uri profesionale, construite personalizat la prețuri accesibile. Cu accent pe design modern, calitate superioară și atenție la detalii, ajut afacerile și persoanele fizice să își stabilească prezența online cu site-uri impresionante și performante.",
      mission: "Misiunea mea este simplă: să fac design-ul web profesional accesibil tuturor. Fie că ești un startup, o afacere mică sau un profesionist creativ, meriți un site care să reflecte brandul tău și să îți captiveze audiența. Lucrez îndeaproape cu fiecare client pentru a înțelege viziunea lor și a o aduce la viață cu precizie și pasiune.",
    },
    servicesPage: {
      title: "Ce Ofer",
      customWebsite: {
        title: "Design Personalizat de Site-uri",
        desc: "Site-uri complet personalizate construite de la zero pentru a se potrivi identității brandului tău, obiectivelor de business și audienței țintă. Fiecare detaliu este creat cu grijă.",
      },
      business: {
        title: "Site-uri de Afaceri & Portofoliu",
        desc: "Site-uri profesionale pentru afaceri, freelanceri și creatori. Prezintă-ți munca, serviciile și povestea într-un mod modern și captivant.",
      },
      ecommerce: {
        title: "Soluții E-commerce",
        desc: "Magazine online puternice cu integrare securizată a plăților, gestionare produse și experiență fluidă pentru utilizatori, pentru a vinde mai mult.",
      },
      fastDev: {
        title: "Livrare Rapidă",
        desc: "Execuție rapidă a proiectelor fără a compromite calitatea. Înțeleg importanța termenelor limită și livrez rezultate la timp.",
      },
      cta: "Solicită o Ofertă Personalizată",
    },
    projects: {
      title: "Proiecte Recente",
      subtitle: "Explorează câteva dintre lucrările mele recente și vezi ce este posibil",
      viewProject: "Vezi Proiectul",
    },
    contact: {
      title: "Să Lucrăm Împreună",
      subtitle: "Spune-mi despre proiectul tău și voi crea o ofertă personalizată pentru tine",
      name: "Numele Tău",
      email: "Email-ul Tău",
      businessType: "Tip Afacere",
      projectDetails: "Detalii Proiect",
      budget: "Buget Aproximativ",
      send: "Trimite Mesaj",
      sending: "Se trimite...",
      success: "Mesaj trimis cu succes!",
      error: "Trimiterea mesajului a eșuat. Te rog încearcă din nou.",
    },
    footer: {
      rights: "Toate drepturile rezervate.",
      tagline: "Construim experiențe digitale care inspiră.",
    },
    stickyCta: "Contactează-mă pentru Site-ul Tău Personalizat",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    localStorage.setItem("language", lang);
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
