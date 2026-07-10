export interface InvitationWebsite {
  id: string;
  name: string;
  description: string;
  image: string;
  categories: string[]; // e.g., ["Bodas", "XV Años", "Bautismos", "Baby Shower", "Cumpleaños", "Eventos"]
  price: string;        // e.g., "$15,000" or "$45 USD"
  demoUrl: string;      // Demo URL link
  tags: string[];       // e.g., ["Floral", "Minimalista", "Elegante", "Moderno"]
  isFeatured?: boolean;
  features?: string[];  // e.g., ["Google Maps", "RSVP", "Cuenta regresiva"]
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface StepItem {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface LandingCopy {
  whatsappNumber: string; // e.g. "5491123456789"
  whatsappWelcomeMessage: string;
  hero: {
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
    quickBenefits: string[];
  };
  beneficios: {
    title: string;
    subtitle: string;
    items: BenefitItem[];
  };
  funciones: {
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  comoContratar: {
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  personalizacion: {
    title: string;
    subtitle: string;
    description: string;
    items: string[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  contacto: {
    title: string;
    subtitle: string;
    formFields: {
      name: string;
      email: string;
      phone: string;
      eventType: string;
      eventDate: string;
      message: string;
    };
  };
}
