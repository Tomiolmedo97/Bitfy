import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

export { WHATSAPP_DISPLAY, whatsappUrl as buildWhatsAppUrl };

export interface Pillar {
  index: string;
  title: string;
  description: string;
  tag: string;
}

export const PILLARS: Pillar[] = [
  {
    index: "01",
    title: "Simplicidad",
    description:
      "Procesos claros. El cliente entiende qué se hace, cuándo y para qué — sin jerga ni burocracia.",
    tag: "CLARIDAD OPERATIVA",
  },
  {
    index: "02",
    title: "Velocidad",
    description:
      "Entregas ágiles, sin sacrificar criterio visual ni detalle técnico. Una web a tiempo empieza a trabajar hoy.",
    tag: "TIEMPO AL AIRE",
  },
  {
    index: "03",
    title: "Cercanía",
    description:
      "Trato directo de principio a fin. Hablás con quien diseña y construye tu sitio, no con un área de cuentas.",
    tag: "TRATO DIRECTO",
  },
  {
    index: "04",
    title: "Resultados",
    description:
      "Cada jerarquía, botón y micro-interacción se diseña para que se entienda, se encuentre y genere consultas.",
    tag: "FOCO EN CONVERSIÓN",
  },
];

export interface Audience {
  id: string;
  index: string;
  label: string;
  headline: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export const AUDIENCES: Audience[] = [
  {
    id: "emprendedores",
    index: "01",
    label: "Emprendedores",
    headline: "Salí al mercado con presencia que inspira respeto desde el día uno.",
    description:
      "Presencia online económica, clara y rápida: una landing de alto impacto o un catálogo pensado para explicar qué vendés y cerrar por WhatsApp.",
    deliverables: [
      "Landing page editorial",
      "Catálogo con pedido por WhatsApp",
      "Dominio y puesta online",
    ],
    timeline: "7 — 14 días",
  },
  {
    id: "profesionales",
    index: "02",
    label: "Profesionales",
    headline: "Tu trayectoria merece un espacio a la altura de tu trabajo.",
    description:
      "Portfolio o sitio personal que transmite autoridad y concentra tus servicios, casos, mirada y contacto directo en una sola experiencia.",
    deliverables: [
      "Portfolio curado",
      "Narrativa de marca personal",
      "Agenda y contacto en 1 clic",
    ],
    timeline: "10 — 15 días",
  },
  {
    id: "pymes",
    index: "03",
    label: "PyMEs",
    headline: "Digitalizá tu operación sin montar estructuras sobredimensionadas.",
    description:
      "Un sitio institucional sólido o un catálogo organizado que eleva la percepción de tu empresa y ordena la entrada de nuevos clientes.",
    deliverables: [
      "Sitio institucional a medida",
      "Catálogo estructurado",
      "Performance + SEO base",
    ],
    timeline: "2 — 4 semanas",
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  idealFor: string;
  highlights: string[];
  image: string;
  fallbackTone: string;
  accentLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Catálogos web",
    shortTitle: "Catálogos",
    description:
      "Mostrá productos o servicios con claridad editorial. El visitante explora, arma su pedido y te escribe sin fricción.",
    idealFor: "Marcas, tiendas, distribuidoras y comercios",
    highlights: [
      "Filtros ágiles por rubro",
      "Carrito o consulta directa a WhatsApp",
      "Fácil de actualizar",
    ],
    image: "/work/oltre-frutti.jpg",
    fallbackTone: "from-[#3a281d] via-[#5c3d28] to-[#8b5e3c]",
    accentLabel: "COMERCIO & PEDIDOS",
  },
  {
    index: "02",
    title: "Landing pages",
    shortTitle: "Landings",
    description:
      "Una página, una oferta, una acción. Arquitectura visual de alto impacto lista para captar consultas sin vueltas.",
    idealFor: "Lanzamientos, campañas de pauta y servicios clave",
    highlights: [
      "Narrativa enfocada en conversión",
      "Carga instantánea en mobile",
      "Integración directa con WhatsApp",
    ],
    image: "/work/m22-store.jpg",
    fallbackTone: "from-[#1a1310] via-[#2c211c] to-[#4e3628]",
    accentLabel: "CONVERSIÓN DIRECTA",
  },
  {
    index: "03",
    title: "Páginas institucionales",
    shortTitle: "Institucionales",
    description:
      "Presencia sólida y atemporal para el negocio que ya existe. Confianza, orden, dirección visual y contacto a un clic.",
    idealFor: "Estudios, arquitectura, tecnología y empresas B2B",
    highlights: [
      "Dirección de arte a medida",
      "Arquitectura clara de servicios",
      "SEO técnico y performance",
    ],
    image: "/work/lc-arquitectura.jpg",
    fallbackTone: "from-[#2c211c] via-[#413028] to-[#7a5438]",
    accentLabel: "IDENTIDAD & CONFIANZA",
  },
  {
    index: "04",
    title: "Webs de productos o servicios",
    shortTitle: "A medida",
    description:
      "La web justa para este momento del negocio. Diseñada a medida de tu flujo real, sin vender tecnología de más.",
    idealFor: "Plataformas simples, reservas y propuestas digitales",
    highlights: [
      "Alcance cerrado y transparente",
      "UI interactiva de alta precisión",
      "Escalable a tu ritmo",
    ],
    image: "/work/predio.jpg",
    fallbackTone: "from-[#231a16] via-[#4a372c] to-[#c4a574]",
    accentLabel: "SOLUCIONES A MEDIDA",
  },
];

export type ProjectCategory = "Todos" | "Institucional" | "Catálogo" | "Plataforma";

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, "Todos">;
  title: string;
  location: string;
  year: string;
  url: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  featured?: boolean;
  palette: [string, string];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "lc-arquitectura",
    index: "01",
    category: "Institucional",
    title: "LC Arquitectura",
    location: "Nordelta, Buenos Aires",
    year: "2026",
    url: "https://lc-arquitectura-web.vercel.app/",
    image: "/work/lc-arquitectura.jpg",
    summary:
      "Estudio en Nordelta. Un sitio para mostrar obra comercial, hotelera y residencial, con el tono sobrio de un estudio premium.",
    challenge:
      "Traducir la materialidad y el nivel de detalle de obras hoteleras, comerciales y residenciales en una presencia digital con peso editorial.",
    solution:
      "Diseñamos una arquitectura limpia con tipografía serifa de contraste, galería inmersiva de obra y recorridos directos hacia consultas de proyecto.",
    highlights: [
      "Dirección editorial arquitectónica",
      "Portfolio curado por tipología",
      "Contacto calificado",
    ],
    featured: true,
    palette: ["#25201c", "#b79d7c"],
  },
  {
    id: "oltre-frutti",
    index: "02",
    category: "Catálogo",
    title: "Oltre Frutti",
    location: "Zona Norte, AR",
    year: "2026",
    url: "https://oltre-frutti.vercel.app/",
    image: "/work/oltre-frutti.jpg",
    summary:
      "Frutas y verduras a domicilio en Zona Norte. Catálogo ágil para armar el pedido y cerrarlo por WhatsApp, sin vueltas.",
    challenge:
      "Agilizar la compra semanal desde el celular evitando carritos complejos, registros innecesarios o listas eternas de texto.",
    solution:
      "Creamos un catálogo fresco, luminoso y ultra directo donde el cliente selecciona productos y envía el pedido estructurado por WhatsApp en segundos.",
    highlights: [
      "Armado de pedido sin login",
      "Envío automático a WhatsApp",
      "Experiencia mobile-first",
    ],
    palette: ["#d9a404", "#264f1d"],
  },
  {
    id: "m22-shop",
    index: "03",
    category: "Catálogo",
    title: "M22 SHOP",
    location: "Buenos Aires, AR",
    year: "2026",
    url: "https://m22-store.vercel.app/",
    image: "/work/m22-store.jpg",
    summary:
      "Remeras de algodón con diseños de videojuegos clásicos. Tienda simple con estética oscura: talles, precio y compra por WhatsApp.",
    challenge:
      "Darle identidad gamer contemporánea y de alta calidad a una marca independiente sin caer en una tienda genérica.",
    solution:
      "Construimos una vidriera de alto contraste con foco en el arte de cada prenda, selección clara de talles y cierre directo en un toque.",
    highlights: [
      "Estética dark de alto impacto",
      "Selector visual de talles",
      "Checkout directo por WhatsApp",
    ],
    palette: ["#111111", "#d93829"],
  },
  {
    id: "inorum",
    index: "04",
    category: "Institucional",
    title: "INOrum",
    location: "Buenos Aires, AR",
    year: "2026",
    url: "https://inorum.vercel.app/",
    image: "/work/inorum.jpg",
    summary:
      "Infraestructura IT, soporte y nube para empresas en Buenos Aires. Presencia clara para presentar servicios y generar reuniones.",
    challenge:
      "Comunicar servicios técnicos complejos (redes, cloud, videoconferencia y soporte corporativo) de forma clara para tomadores de decisión.",
    solution:
      "Ordenamos la propuesta en una interfaz corporativa limpia, moderna y confiable que convierte visitas en solicitudes de asesoría.",
    highlights: [
      "Arquitectura B2B clara",
      "Propuesta de valor escaneable",
      "CTA directo a asesoría",
    ],
    palette: ["#f4f7fb", "#1c5df2"],
  },
  {
    id: "predio",
    index: "05",
    category: "Plataforma",
    title: "Predio",
    location: "Provincia de Buenos Aires",
    year: "2026",
    url: "https://predio-soft.vercel.app/",
    image: "/work/predio.jpg",
    summary:
      "Reservá salones, peloteros, canchas y quinchos en la Provincia de Buenos Aires. Filtrá, elegí el turno y publicá tu espacio.",
    challenge:
      "Conectar anfitriones de espacios y personas buscando turno en una experiencia rápida, clara y sin pasos redundantes.",
    solution:
      "Desarrollamos una plataforma ágil de búsqueda, filtrado por zona y categoría, y publicación simple para anfitriones.",
    highlights: [
      "Búsqueda y filtros combinados",
      "Flujo dual cliente / anfitrión",
      "UI limpia y veloz",
    ],
    palette: ["#f5f3ee", "#1d6a47"],
  },
];

export interface ProcessStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  duration: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    phase: "DESCUBRIMIENTO",
    title: "Definimos alcance cerrado",
    description:
      "Charlamos por WhatsApp o videollamada corta. Entendemos tu negocio, qué vendés y qué tiene que lograr la web. Sin vueltas ni propuestas infladas.",
    duration: "Día 1–2",
    deliverable: "Alcance, precio cerrado y mapa del sitio",
  },
  {
    index: "02",
    phase: "DIRECCIÓN & DISEÑO",
    title: "Craft visual a medida",
    description:
      "Bajamos la identidad de tu marca a una interfaz con criterio editorial: tipografía, ritmo, contraste y recorridos pensados para convertir.",
    duration: "Día 3–6",
    deliverable: "Prototipo interactivo navegable",
  },
  {
    index: "03",
    phase: "DESARROLLO",
    title: "Código rápido y limpio",
    description:
      "Construimos el sitio con performance real, responsive cuidado al píxel en mobile y desktop, y optimización técnica base desde el arranque.",
    duration: "Día 7–12",
    deliverable: "Preview en vivo para revisión directa",
  },
  {
    index: "04",
    phase: "LANZAMIENTO",
    title: "Web lista para trabajar",
    description:
      "Publicamos en tu dominio, conectamos WhatsApp y verificamos cada detalle. Te entregamos una herramienta lista para recibir consultas.",
    duration: "Día 13–14",
    deliverable: "Sitio online + soporte de salida",
  },
];
