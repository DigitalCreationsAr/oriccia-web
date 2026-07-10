import { LandingCopy } from "./types";

/**
 * =========================================================================
 * ARCHIVO DE PERSONALIZACIÓN DE TEXTOS Y COPIES (ORICCIA)
 * =========================================================================
 * 
 * En este archivo podés modificar de forma centralizada todos los textos,
 * títulos, subtítulos, botones, descripciones y preguntas frecuentes de la
 * página principal de Oriccia.
 * 
 * Simplemente cambiá el texto entre comillas para que se actualice en la web.
 */
export const INITIAL_LANDING_COPY: LandingCopy = {
  // Número de WhatsApp al que llegarán las consultas (Formato internacional, sin '+' ni espacios)
  whatsappNumber: "5491123532721", 
  
  // Mensaje predefinido al iniciar un chat de consulta general
  whatsappWelcomeMessage: "Hola Oriccia! Me gustaría consultar por una invitación digital para mi evento.",
  
  // ==========================================
  // SECCIÓN 1: HERO (ENCABEZADO / PORTADA DE INICIO)
  // ==========================================
  hero: {
    title: "Invitá en segundos y disfrutá de lo que realmente importa.",
    subtitle: "Diseños web elegantes, personalizados e interactivos para bodas, quinceaños, bautismos, baby showers y eventos especiales.",
    primaryBtn: "Ver catálogo completo",
    secondaryBtn: "Consultar por WhatsApp",
    quickBenefits: [
      "100% Personalizadas",
      "Adaptables a celulares",
      "Entrega rápida",
      "Fácil de compartir"
    ]
  },
  
  // ==========================================
  // SECCIÓN 2: BENEFICIOS
  // ==========================================
  beneficios: {
    title: "La forma más facil de invitar",
    subtitle: "Ofrecé una experiencia única, práctica y sostenible para tus invitados con la más alta atención al detalle.",
    items: [
      {
        id: "b1",
        title: "Práctica",
        description: "Compartí tu invitación de manera instantánea mediante un simple enlace por WhatsApp o redes sociales.",
        iconName: "Share2"
      },
      {
        id: "b2",
        title: "Personalizable",
        description: "Adaptamos cada detalle al estilo de tu evento: paleta de colores, fotos e información.",
        iconName: "Sparkles"
      },
      {
        id: "b3",
        title: "Interactiva",
        description: "Tus invitados pueden confirmar asistencia en tiempo real, ver mapas de ubicación y acceder a playlists.",
        iconName: "MousePointerClick"
      },
      {
        id: "b4",
        title: "Sustentable",
        description: "Una alternativa ecológica y moderna. Sin impresiones, químicos ni desperdicio de papel.",
        iconName: "Leaf"
      },
      {
        id: "b5",
        title: "Siempre disponible",
        description: "Tus invitados pueden revisarla las veces que quieran desde cualquier celular, tablet o computadora.",
        iconName: "Smartphone"
      },
      {
        id: "b6",
        title: "Fácil de actualizar",
        description: "Permite corregir o actualizar la información sobre el evento al instante y sin volver a imprimir.",
        iconName: "RefreshCw"
      }
    ]
  },

  // ==========================================
  // SECCIÓN 3: FUNCIONES INTERACTIVAS (MÓDULOS DEL TELÉFONO)
  // ==========================================
  funciones: {
    title: "Mucho más que una invitación",
    subtitle: "Cada diseño puede integrar múltiples módulos interactivos para brindar toda la información del evento.",
    items: [
      { id: "f1", title: "Carruseles de fotografías", description: "Mostrá tus mejores retratos en un slider interactivo y elegante." },
      { id: "f2", title: "Galerías de imágenes", description: "Sección completa para compartir momentos especiales previos al gran día." },
      { id: "f3", title: "Videos", description: "Incrustá un video emotivo de invitación o de pre-boda." },
      { id: "f4", title: "Música de fondo", description: "Acompañá la lectura con tu melodía favorita en reproducción automática." },
      { id: "f5", title: "Google Calendar", description: "Permite a tus invitados guardar la fecha en su calendario con un solo botón." },
      { id: "f6", title: "Google Maps", description: "Ubicación del salón y la ceremonia con indicaciones de GPS integradas." },
      { id: "f7", title: "Cuenta regresiva", description: "Un contador interactivo en tiempo real que aumenta la expectativa del evento." },
      { id: "f8", title: "WhatsApp & RSVP directo", description: "Confirmación directa de asistencia directo a tu teléfono o formulario." },
      { id: "f9", title: "Administrador de respuestas", description: "Opción de recibir confirmaciones en una planilla centralizada y ordenada." },
      { id: "f10", title: "Regalos y datos bancarios", description: "Facilitá los datos de tu cuenta bancaria o tu lista de regalos preferida." },
      { id: "f11", title: "Itinerario del evento", description: "Cronograma detallado con horarios del evento para que nadie se pierda de nada." },
      { id: "f12", title: "Hashtag de Instagram", description: "Invitá a todos a subir contenido de tu evento bajo una etiqueta unificada." },
      { id: "f13", title: "Playlist de Spotify", description: "Tus invitados pueden proponer canciones directamente para la fiesta." },
      { id: "f14", title: "Dominio personalizado", description: "Un enlace elegante con tus nombres que se mantendrá activo 1 mes después." }
    ]
  },

  // ==========================================
  // SECCIÓN 4: CÓMO CONTRATAR (PASOS)
  // ==========================================
  comoContratar: {
    title: "Contratar es muy simple",
    subtitle: "Nuestro proceso de diseño está pensado para que disfrutes de preparar tu evento sin estrés.",
    steps: [
      {
        id: "s1",
        stepNumber: 1,
        title: "Elegís el diseño",
        description: "Explorás nuestro catálogo y seleccionás el diseño web que mejor se adapte al estilo de tu celebración."
      },
      {
        id: "s2",
        stepNumber: 2,
        title: "Nos enviás tus datos",
        description: "Completás un sencillo formulario con la información del evento, ubicaciones, cronogramas y fotografías."
      },
      {
        id: "s3",
        stepNumber: 3,
        title: "Revisás las pruebas",
        description: "Te enviamos un enlace privado para que veas el diseño preliminar. Tenés hasta dos rondas de correcciones gratis."
      },
      {
        id: "s4",
        stepNumber: 4,
        title: "¡Listo para compartir!",
        description: "Una vez aprobado, habilitamos tu invitación en su dominio final en un plazo menor a 48 horas."
      }
    ]
  },

  // ==========================================
  // SECCIÓN 5: PERSONALIZACIÓN EXTRA
  // ==========================================
  personalizacion: {
    title: "Personalizá tu invitación",
    subtitle: "Hacemos que tu invitación digital sea tan única como tu historia de amor o tu celebración.",
    description: "Según el diseño web elegido, podés adaptar cada sección para que exprese fielmente la esencia de tu evento:",
    items: [
      "Nombres y datos generales del evento",
      "Fechas, horarios y ubicaciones del evento",
      "Fotografías (portada, galería o carrusel)",
      "Colores principales para combinar con tu paleta de decoración",
      "Textos personalizados, dress code o aclaraciones",
      "Datos bancarios para listas de regalos",
      "Enlaces externos (spotyfy, instagram, whatsapp)",
      "Itinerario del evento"
    ]
  },

  // ==========================================
  // SECCIÓN 6: FAQ (PREGUNTAS FRECUENTES)
  // ==========================================
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Despejá todas tus dudas sobre el servicio de invitaciones interactivas de Oriccia.",
    items: [
      {
        id: "q1",
        question: "¿La invitación funciona en todos los dispositivos?",
        answer: "Sí, absolutamente. Todas nuestras invitaciones son 100% responsivas, lo que significa que se verán hermosas y funcionarán de manera fluida en cualquier smartphone, tablet o computadora."
      },
      {
        id: "q2",
        question: "¿Necesito descargar alguna aplicación?",
        answer: "No, en absoluto. Las invitaciones son sitios web interactivos. Tus invitados solo necesitan presionar el enlace que les envíes por WhatsApp para abrir la invitación directamente en su navegador."
      },
      {
        id: "q3",
        question: "¿Cuánto tarda la entrega?",
        answer: "Una vez que nos compartís toda la información y fotografías necesarias para el diseño, te enviaremos la primera prueba. Tras tu aprobación, la invitación final está lista para compartir en menos de 48 horas."
      },
      {
        id: "q4",
        question: "¿Puedo modificar colores y fotografías?",
        answer: "Sí. Adaptamos la paleta de colores del diseño elegido para que combine con la temática de tu fiesta y reemplazamos las fotografías demo con tus propias fotos."
      },
      {
        id: "q5",
        question: "¿Cómo reciben la invitación mis invitados?",
        answer: "Te entregamos un enlace web elegante y personalizado (por ejemplo: oriccia.com/boda-sofia-y-mateo). Podés copiar y pegar este enlace y enviarlo por WhatsApp, Telegram, correo electrónico, o colocarlo en tus redes sociales."
      },
      {
        id: "q6",
        question: "¿Cuánto tiempo permanece activa?",
        answer: "Por defecto, tu invitación permanecerá activa y totalmente funcional desde el momento de su publicación hasta un mes (30 días) después de la fecha del evento."
      },
      {
        id: "q7",
        question: "¿Puedo solicitar una invitación totalmente personalizada?",
        answer: "¡Claro que sí! Si tenés una idea única o querés un diseño exclusivo desde cero que combine exactamente con tu papelería física, escribinos por WhatsApp para cotizar un diseño a medida."
      }
    ]
  },

  // ==========================================
  // SECCIÓN 7: FORMULARIO DE CONTACTO
  // ==========================================
  contacto: {
    title: "¿Lista para crear tu invitación?",
    subtitle: "Completá el formulario y nos pondremos en contacto con vos a la brevedad para asesorarte y comenzar a diseñar.",
    formFields: {
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Número de WhatsApp",
      eventType: "Tipo de evento",
      eventDate: "Fecha del evento",
      message: "Mensaje o detalles especiales (opcional)"
    }
  }
};
