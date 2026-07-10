import { InvitationWebsite, LandingCopy } from "./types";
import { INITIAL_LANDING_COPY } from "./copyCustomization";
import oricciaWeddingInvitation from "./assets/images/oriccia_wedding_invitation_1783426991827.jpg";
import oricciaHeroMockup from "./assets/images/oriccia_hero_mockup_1783426836986.jpg";

// Re-export initial landing copy from the new copyCustomization.ts file
export { INITIAL_LANDING_COPY };

// ==========================================
// SELECCIÓN DE DISEÑOS DE CATÁLOGO INICIAL
// ==========================================
export const INITIAL_DESIGNS: InvitationWebsite[] = [
  {
    id: "d1",
    name: "Aura Floral",
    description: "Un diseño romántico y clásico con detalles de acuarelas florales suaves en rosa viejo y follaje sutil. Ideal para bodas de ensueño al aire libre.",
    image: oricciaWeddingInvitation,
    categories: ["Bodas", "XV Años"],
    price: "$18.500 ARS",
    demoUrl: "https://oriccia-aura-floral-demo.netlify.app",
    tags: ["Floral", "Romántico", "Bodas", "Elegante"],
    isFeatured: true
  },
  {
    id: "d2",
    name: "Bordeaux Royale",
    description: "Diseño elegante con tipografía editorial de alto impacto y una paleta profunda que evoca distinción. Magnífico para bodas nocturnas y banquetes de gala.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    categories: ["Bodas", "Eventos"],
    price: "$21.000 ARS",
    demoUrl: "https://oriccia-bordeaux-demo.netlify.app",
    tags: ["Editorial", "Solemne", "Elegante", "Premium"],
    isFeatured: true
  },
  {
    id: "d3",
    name: "Golden Glamour",
    description: "Destellos dorados con fondos oscuros o crema que logran el balance perfection entre modernidad y sofisticación. Especial para fiestas de quinceaños.",
    image: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=800&q=80",
    categories: ["XV Años"],
    price: "$19.000 ARS",
    demoUrl: "https://oriccia-golden-glamour.netlify.app",
    tags: ["Glitz", "Moderna", "XV Años", "Fiestas"],
    isFeatured: true
  },
  {
    id: "d4",
    name: "Pure Celeste",
    description: "Limpio, con abundante espacio en blanco, detalles celestes pastel o rosados, y una tipografía serif muy fina. Ideal para bautismos y celebraciones sagradas.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80",
    categories: ["Bautismos", "Baby Shower"],
    price: "$15.500 ARS",
    demoUrl: "https://oriccia-pure-celeste.netlify.app",
    tags: ["Pastel", "Infantil", "Bautismo", "Minimalista"],
    isFeatured: true
  },
  {
    id: "d5",
    name: "Boutique Botanic",
    description: "Verdes oliva y detalles de ramitas botánicas dibujadas a mano en oro fino. Perfecto para parejas que buscan una boda natural, chic y sustentable.",
    image: oricciaHeroMockup,
    categories: ["Bodas", "Eventos"],
    price: "$20.000 ARS",
    demoUrl: "https://oriccia-botanical-demo.netlify.app",
    tags: ["Botánico", "Sustentable", "Chic", "Bodas"],
    isFeatured: true
  },
  {
    id: "d6",
    name: "Sweet Cloud",
    description: "Estilo tierno, con acuarelas en tonos pasteles, nubes de ensueño e ilustraciones sutiles de animalitos del bosque. Excelente para baby shower.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    categories: ["Baby Shower", "Cumpleaños"],
    price: "$14.500 ARS",
    demoUrl: "https://oriccia-sweet-cloud.netlify.app",
    tags: ["Tierno", "Baby Shower", "Acuarela", "Dulce"],
    isFeatured: false
  }
];
