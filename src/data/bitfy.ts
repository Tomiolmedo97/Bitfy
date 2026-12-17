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
      "Una landing clara o un catálogo con precios y pedido por WhatsApp — como hicimos para Oltre Frutti o Bangert Pâtisserie — listo para vender desde el celular.",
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
    fallbackTone: "from-espresso-deep via-espresso to-castano",
    accentLabel: "COMERCIO & PEDIDOS",
  },
  {
    index: "02",
    title: "Landing pages",
    shortTitle: "Landings",
    description:
      "Una página enfocada en una oferta puntual (un servicio, un lanzamiento o una campaña) con formulario o botón directo a tu WhatsApp para captar consultas.",
    idealFor: "Lanzamientos, campañas de pauta y servicios clave",
    highlights: [
      "Narrativa enfocada en conversión",
      "Carga instantánea en mobile",
      "Integración directa con WhatsApp",
    ],
    image: "/work/m22-store.jpg",
    fallbackTone: "from-espresso-deep via-espresso to-castano-dark",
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
    fallbackTone: "from-espresso via-castano-dark to-castano",
    accentLabel: "IDENTIDAD & CONFIANZA",
  },
  {
    index: "04",
    title: "Webs de productos o servicios",
    shortTitle: "A medida",
    description:
      "La web justa para este momento del negocio. Diseñada a medida de tu flujo real, sin vender tecnología de más.",
    idealFor: "Portales privados, calculadoras internas y propuestas digitales",
    highlights: [
      "Alcance cerrado y transparente",
      "UI interactiva de alta precisión",
      "Escalable a tu ritmo",
    ],
    image: "/work/bangert-presupuestos.jpg",
    fallbackTone: "from-espresso-deep via-espresso to-trigo",
    accentLabel: "SOLUCIONES A MEDIDA",
  },
  {
    index: "05",
    title: "Sistema de reservas",
    shortTitle: "Reservas",
    description:
      "Gestioná turnos, citas o alquiler de espacios online sin mensajes de ida y vuelta. Agenda clara y adaptable a distintos rubros.",
    idealFor: "Canchas, salones, estética, peluquerías, consultorios y estudios",
    highlights: [
      "Disponibilidad y turnos en tiempo real",
      "Confirmación simple o por WhatsApp",
      "Adaptable a múltiples negocios",
    ],
    image: "/work/predio.jpg",
    fallbackTone: "from-espresso-deep via-espresso to-castano",
    accentLabel: "TURNOS & AGENDA ONLINE",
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
      "Mostrar obra comercial, hotelera y residencial de Nordelta en un portfolio web ordenado por tipología que permita pedir reuniones de proyecto en un clic.",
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
      "Catálogo en fondo oscuro",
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
  {
    id: "bangert-patisserie",
    index: "06",
    category: "Catálogo",
    title: "Bangert Pâtisserie",
    location: "San Miguel, Buenos Aires",
    year: "2026",
    url: "https://bangert-patisserie.vercel.app/",
    image: "/work/bangert-patisserie.jpg",
    summary:
      "Pastelería artesanal y tortas a pedido en San Miguel. Catálogo de 18 creaciones con personalización de tamaño, dedicatoria y pedido directo por WhatsApp.",
    challenge:
      "Mostrar una carta artesanal variada (clásicas, cheesecakes, opciones sin azúcar y tortas personalizadas) simplificando el armado de pedidos con 48 hs de anticipación.",
    solution:
      "Diseñamos un catálogo cálido y editorial con filtros por categoría, buscador en vivo, selector de diámetro (20 y 26 cm) y carrito multi-ítem que envía el pedido completo por WhatsApp.",
    highlights: [
      "Personalización 20 / 26 cm",
      "Carrito multi-ítem a WhatsApp",
      "Filtros + buscador en vivo",
    ],
    palette: ["#faf6f2", "#8c5a3c"],
  },
  {
    id: "bangert-presupuestos",
    index: "07",
    category: "Plataforma",
    title: "Bangert — Taller de Presupuestos",
    location: "San Miguel, Buenos Aires",
    year: "2026",
    url: "https://bangert-patisserie.vercel.app/presupuestos",
    image: "/work/bangert-presupuestos.jpg",
    summary:
      "Portal privado de gestión interna para la pastelería: permite administrar precios de materias primas y calcular costos y presupuestos de tortas a pedido al instante.",
    challenge:
      "Reemplazar planillas manuales donde cada cambio en el precio de un insumo obligaba a recalcular uno por uno los costos y márgenes de cada torta.",
    solution:
      "Creamos un portal web con acceso privado por usuario y contraseña para centralizar materias primas, recetas y cálculos de costos precisos en segundos desde cualquier dispositivo.",
    highlights: [
      "Portal privado con login",
      "Gestión de materias primas",
      "Cálculo automático de costos",
    ],
    palette: ["#faf6f2", "#8c5a3c"],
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

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    index: "01",
    question: "¿Cuánto tarda en estar lista una página web con Bitfy?",
    answer:
      "Una landing page o catálogo simple suele quedar publicado entre 7 y 14 días desde que definimos el alcance. Los sitios institucionales o plataformas a medida toman entre 2 y 4 semanas, con avances visibles desde los primeros días.",
  },
  {
    index: "02",
    question: "¿Cómo funciona un catálogo web con pedidos por WhatsApp?",
    answer:
      "Tus clientes exploran productos o servicios desde el celular, eligen cantidades o variantes y tocan un botón que abre tu WhatsApp con el pedido ya armado y ordenado. Sin comisiones por venta, sin registros obligatorios ni fricción.",
  },
  {
    index: "03",
    question: "¿Qué incluye el servicio de diseño y desarrollo web?",
    answer:
      "Incluye diseño visual a medida adaptado a tu marca, desarrollo responsive para celular y escritorio, optimización de velocidad y SEO técnico base, integración directa con WhatsApp y puesta online en tu dominio.",
  },
  {
    index: "04",
    question: "¿Necesito tener dominio y hosting antes de empezar?",
    answer:
      "No hace falta. Si ya tenés dominio (por ejemplo .com.ar o .com), conectamos el sitio nuevo ahí. Si todavía no lo registraste, te guiamos paso a paso para dejarlo a tu nombre y desplegamos en infraestructura rápida y confiable.",
  },
  {
    index: "05",
    question: "¿Trabajan solo en Buenos Aires o con clientes de toda Argentina?",
    answer:
      "Estamos basados en Buenos Aires (Zona Norte y CABA), pero trabajamos 100% remoto con emprendedores, profesionales y PyMEs de toda Argentina y el exterior, con trato directo por WhatsApp y videollamadas breves.",
  },
  {
    index: "06",
    question: "¿Cómo se cotiza y cómo se paga un proyecto?",
    answer:
      "Arrancamos con una charla corta por WhatsApp para entender qué necesitás y te pasamos una propuesta con alcance, plazo y precio cerrado. Sin abonos sorpresa ni plataformas sobredimensionadas.",
  },
];
