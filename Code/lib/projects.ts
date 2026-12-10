import type { Lang } from "./i18n";

/* ─────────────────────────────────────────────────────────────────────────────
   Project showcase — the web platforms and mobile apps Diego has designed and
   built. Images live in /public/projects (originals in docs/projects/
   web-mobile-showcase). Stack names match the skill names in lib/skills.ts so a
   skill chip can filter the showcase.
   ───────────────────────────────────────────────────────────────────────────── */

export type Kind = "web" | "mobile";
export type Industry =
  | "food"
  | "beauty"
  | "legal"
  | "health"
  | "education"
  | "corporate"
  | "media"
  | "realEstate"
  | "travel"
  | "fashion"
  | "fitness"
  | "pets"
  | "entertainment"
  | "creative";

type L = Record<Lang, string>;

export type Project = {
  id: string;
  name: string;
  kind: Kind;
  ai: boolean;
  industry: Industry;
  platforms: string[];
  accent: string;
  tagline: L;
  desc: L;
  features: L[];
  stack: string[];
  src: string;
  w: number;
  h: number;
};

const T = (en: string, pt: string, es: string): L => ({ en, pt, es });

type Def = Omit<Project, "src" | "w" | "h">;
const P = (d: Def): Project => ({ ...d, src: `/projects/${d.id}.jpg`, w: 1672, h: 941 });

const WEB = ["Web"];
const APP = ["iOS", "Android"];

export const PROJECTS: Project[] = [
  P({
    id: "fynix-ai-fitness",
    name: "Fynix",
    kind: "mobile",
    ai: true,
    industry: "fitness",
    platforms: APP,
    accent: "#E3262F",
    tagline: T("AI-powered fitness companion", "Parceiro fitness com IA", "Compañero fitness con IA"),
    desc: T(
      "Snap a meal and Fynix recognises the food, estimates calories and macros, tracks progress and coaches you through an AI fitness assistant.",
      "Fotografe a refeição e o Fynix reconhece os alimentos, estima calorias e macros, acompanha a evolução e orienta você com um assistente fitness de IA.",
      "Fotografía tu comida y Fynix reconoce los alimentos, estima calorías y macros, sigue tu progreso y te guía con un asistente fitness de IA.",
    ),
    features: [
      T("Meal recognition from a photo", "Reconhecimento de refeições por foto", "Reconocimiento de comidas por foto"),
      T("Calorie & macro estimation", "Estimativa de calorias e macros", "Estimación de calorías y macros"),
      T("24/7 AI fitness assistant", "Assistente fitness de IA 24/7", "Asistente fitness de IA 24/7"),
    ],
    stack: ["Flutter (Dart)", "Python", "FastAPI", "TensorFlow", "OpenAI API", "Firebase"],
  }),
  P({
    id: "megasis-editorial",
    name: "MEGASIS",
    kind: "web",
    ai: false,
    industry: "media",
    platforms: WEB,
    accent: "#D7262E",
    tagline: T("Digital stories, culture and innovation", "Histórias digitais, cultura e inovação", "Historias digitales, cultura e innovación"),
    desc: T(
      "A dynamic editorial platform connecting science, technology, culture, health and video in one engaging reading experience.",
      "Uma plataforma editorial dinâmica que reúne ciência, tecnologia, cultura, saúde e vídeo em uma experiência de leitura envolvente.",
      "Una plataforma editorial dinámica que une ciencia, tecnología, cultura, salud y video en una experiencia de lectura atractiva.",
    ),
    features: [
      T("Multi-section editorial CMS", "CMS editorial com várias editorias", "CMS editorial multisección"),
      T("Video stories via YouTube Data API", "Vídeos pela YouTube Data API", "Videos con YouTube Data API"),
      T("Optimised media with Cloudinary", "Mídia otimizada com Cloudinary", "Medios optimizados con Cloudinary"),
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Cloudinary", "YouTube Data API"],
  }),
  P({
    id: "lumea-ai-skincare",
    name: "Luméa AI",
    kind: "mobile",
    ai: true,
    industry: "beauty",
    platforms: APP,
    accent: "#B07FD3",
    tagline: T("AI skincare companion", "Assistente de skincare com IA", "Asistente de skincare con IA"),
    desc: T(
      "Personalised skin analysis from a selfie, intelligent product discovery and effortless beauty shopping with secure checkout.",
      "Análise de pele personalizada a partir de uma selfie, descoberta inteligente de produtos e compras de beleza sem esforço, com checkout seguro.",
      "Análisis de piel personalizado a partir de un selfie, descubrimiento inteligente de productos y compras de belleza sin esfuerzo, con pago seguro.",
    ),
    features: [
      T("Selfie-based skin analysis", "Análise de pele por selfie", "Análisis de piel con selfie"),
      T("Personalised routines & products", "Rotinas e produtos personalizados", "Rutinas y productos personalizados"),
      T("In-app shopping with Stripe", "Compras no app com Stripe", "Compras en la app con Stripe"),
    ],
    stack: ["Flutter (Dart)", "FastAPI", "PostgreSQL", "OpenAI API", "Stripe"],
  }),
  P({
    id: "uptown-property",
    name: "Uptown",
    kind: "web",
    ai: false,
    industry: "realEstate",
    platforms: WEB,
    accent: "#E0306E",
    tagline: T("Smarter property discovery", "Busca de imóveis mais inteligente", "Búsqueda de inmuebles más inteligente"),
    desc: T(
      "A modern real-estate platform connecting buyers with homes and trusted agents, with map search and faster property discovery.",
      "Uma plataforma imobiliária moderna que conecta compradores a imóveis e corretores de confiança, com busca no mapa e descoberta mais rápida.",
      "Una plataforma inmobiliaria moderna que conecta compradores con viviendas y agentes de confianza, con búsqueda en mapa y descubrimiento más rápido.",
    ),
    features: [
      T("Map-based search with Google Maps", "Busca por mapa com Google Maps", "Búsqueda en mapa con Google Maps"),
      T("Agent profiles & exclusive offers", "Perfis de corretores e ofertas exclusivas", "Perfiles de agentes y ofertas exclusivas"),
      T("Secure deposits with Stripe", "Sinal seguro com Stripe", "Reservas seguras con Stripe"),
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Google Maps API", "Stripe"],
  }),
  P({
    id: "nomadstay-travel",
    name: "Nomadstay",
    kind: "mobile",
    ai: true,
    industry: "travel",
    platforms: [...APP, "Web"],
    accent: "#F06A1D",
    tagline: T("Find your perfect stay, anywhere", "Encontre a estadia ideal, em qualquer lugar", "Encuentra tu estancia ideal, en cualquier lugar"),
    desc: T(
      "Nomadstay helps travellers find their next home with real-time residential details, easy search, trusted information and AI recommendations.",
      "O Nomadstay ajuda viajantes a encontrar o próximo lar, com detalhes dos imóveis em tempo real, busca fácil, informações confiáveis e recomendações com IA.",
      "Nomadstay ayuda a los viajeros a encontrar su próximo hogar, con detalles en tiempo real, búsqueda fácil, información fiable y recomendaciones con IA.",
    ),
    features: [
      T("Real-time homes & details", "Imóveis e detalhes em tempo real", "Viviendas y detalles en tiempo real"),
      T("AI-assisted search", "Busca assistida por IA", "Búsqueda asistida por IA"),
      T("Bookings & payments with Stripe", "Reservas e pagamentos com Stripe", "Reservas y pagos con Stripe"),
    ],
    stack: ["React Native", "Next.js", "Node.js", "PostgreSQL", "Firebase", "OpenAI API", "Stripe"],
  }),
  P({
    id: "medica-healthcare",
    name: "Medica",
    kind: "web",
    ai: false,
    industry: "health",
    platforms: WEB,
    accent: "#1F55D6",
    tagline: T("Healthcare, simplified", "Saúde, simplificada", "Salud, simplificada"),
    desc: T(
      "A responsive medical platform that helps patients explore services, meet specialists and book care with confidence.",
      "Uma plataforma médica responsiva que ajuda pacientes a conhecer serviços, encontrar especialistas e agendar atendimento com confiança.",
      "Una plataforma médica responsiva que ayuda a los pacientes a explorar servicios, conocer especialistas y reservar atención con confianza.",
    ),
    features: [
      T("Specialist directory", "Diretório de especialistas", "Directorio de especialistas"),
      T("Online appointment booking", "Agendamento online", "Reserva de citas online"),
      T("Headless CMS content", "Conteúdo via headless CMS", "Contenido con headless CMS"),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Headless CMS"],
  }),
  P({
    id: "photix-ai-studio",
    name: "Photix",
    kind: "mobile",
    ai: true,
    industry: "creative",
    platforms: APP,
    accent: "#B14CF0",
    tagline: T("Create. Transform. Amaze.", "Crie. Transforme. Surpreenda.", "Crea. Transforma. Sorprende."),
    desc: T(
      "An AI-powered creativity studio that turns ideas, styles and photos into stunning visuals in seconds: text-to-image, style transfer, avatars and editing.",
      "Um estúdio criativo com IA que transforma ideias, estilos e fotos em imagens incríveis em segundos: texto para imagem, transferência de estilo, avatares e edição.",
      "Un estudio creativo con IA que convierte ideas, estilos y fotos en imágenes increíbles en segundos: texto a imagen, transferencia de estilo, avatares y edición.",
    ),
    features: [
      T("Text-to-image generation", "Geração de imagens por texto", "Generación de imágenes por texto"),
      T("Style transform & AI avatars", "Transferência de estilo e avatares IA", "Transferencia de estilo y avatares IA"),
      T("AI image editor", "Editor de imagens com IA", "Editor de imágenes con IA"),
    ],
    stack: ["Flutter (Dart)", "Python", "PyTorch", "Hugging Face", "FastAPI"],
  }),
  P({
    id: "gourmet-restaurant",
    name: "Gourmet",
    kind: "web",
    ai: false,
    industry: "food",
    platforms: WEB,
    accent: "#E8692A",
    tagline: T("Fine dining, beautifully online", "Alta gastronomia, linda online", "Alta cocina, preciosa online"),
    desc: T(
      "A modern restaurant experience for discovering signature dishes and memorable dining, with a rich menu and reservations.",
      "Uma experiência moderna de restaurante para descobrir pratos assinatura e momentos memoráveis, com cardápio completo e reservas.",
      "Una experiencia de restaurante moderna para descubrir platos de autor y momentos memorables, con menú completo y reservas.",
    ),
    features: [
      T("Interactive menu", "Cardápio interativo", "Menú interactivo"),
      T("Table reservations", "Reserva de mesas", "Reserva de mesas"),
      T("Fast, image-rich pages", "Páginas rápidas e visuais", "Páginas rápidas y visuales"),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  }),
  P({
    id: "vidora-ai-video-app",
    name: "Vidora AI",
    kind: "mobile",
    ai: true,
    industry: "creative",
    platforms: APP,
    accent: "#7B5CF5",
    tagline: T("From idea to video, powered by AI", "Da ideia ao vídeo, com IA", "De la idea al video, con IA"),
    desc: T(
      "Describe an idea and Vidora writes the script, generates the visuals, adds voice and music, and exports a finished video in three simple steps.",
      "Descreva uma ideia e o Vidora escreve o roteiro, gera as imagens, adiciona voz e música e exporta o vídeo pronto em três passos simples.",
      "Describe una idea y Vidora escribe el guion, genera las imágenes, añade voz y música y exporta el video terminado en tres pasos.",
    ),
    features: [
      T("AI script generation", "Roteiro gerado por IA", "Guion generado por IA"),
      T("AI visuals, voice & music", "Imagens, voz e música com IA", "Imágenes, voz y música con IA"),
      T("Export & share in one tap", "Exportar e compartilhar com um toque", "Exportar y compartir con un toque"),
    ],
    stack: ["React Native", "Expo", "Node.js", "OpenAI API", "AWS"],
  }),
  P({
    id: "petvet-pet-care",
    name: "Petvet",
    kind: "web",
    ai: false,
    industry: "pets",
    platforms: WEB,
    accent: "#EC4F8C",
    tagline: T("Pet care platform", "Plataforma de cuidados pet", "Plataforma de cuidado de mascotas"),
    desc: T(
      "Modern veterinary care, grooming and appointment booking for happier pets, with care packages, clinic locations and online payments.",
      "Cuidados veterinários modernos, banho e tosa e agendamento online para pets mais felizes, com pacotes, localização de clínicas e pagamentos online.",
      "Atención veterinaria moderna, peluquería y reservas online para mascotas más felices, con paquetes, ubicación de clínicas y pagos online.",
    ),
    features: [
      T("Appointment booking", "Agendamento de consultas", "Reserva de citas"),
      T("Care packages with Stripe", "Pacotes com pagamento via Stripe", "Paquetes con pago vía Stripe"),
      T("Clinic finder with Google Maps", "Clínicas no Google Maps", "Clínicas en Google Maps"),
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Google Maps API"],
  }),
  P({
    id: "nexify-streaming",
    name: "Nexify",
    kind: "web",
    ai: false,
    industry: "entertainment",
    platforms: ["Web", ...APP],
    accent: "#1FB6E8",
    tagline: T("Streaming experience, redefined", "Streaming, redefinido", "Streaming, redefinido"),
    desc: T(
      "A modern, immersive platform for discovering and enjoying movies and series, with a personalised watchlist and offline downloads on mobile.",
      "Uma plataforma moderna e imersiva para descobrir e assistir filmes e séries, com lista personalizada e downloads offline no celular.",
      "Una plataforma moderna e inmersiva para descubrir y disfrutar películas y series, con lista personalizada y descargas offline en el móvil.",
    ),
    features: [
      T("Personalised watchlist", "Lista personalizada", "Lista personalizada"),
      T("Seamless web & mobile playback", "Reprodução contínua na web e no celular", "Reproducción continua en web y móvil"),
      T("Offline downloads", "Downloads offline", "Descargas offline"),
    ],
    stack: ["Next.js", "React Native", "Node.js", "Redis", "AWS"],
  }),
  P({
    id: "kayelux-beauty-salon",
    name: "Kayelux",
    kind: "web",
    ai: false,
    industry: "beauty",
    platforms: WEB,
    accent: "#D49A55",
    tagline: T("Beauty & spa wellness", "Beleza e bem-estar", "Belleza y bienestar"),
    desc: T(
      "An elegant website for a beauty and spa salon, designed to showcase services and artists and to take appointments online.",
      "Um site elegante para um salão de beleza e spa, pensado para apresentar serviços e profissionais e receber agendamentos online.",
      "Un sitio elegante para un salón de belleza y spa, pensado para mostrar servicios y profesionales y recibir citas online.",
    ),
    features: [
      T("Online booking", "Agendamento online", "Reservas online"),
      T("Artist & service showcase", "Vitrine de serviços e profissionais", "Vitrina de servicios y profesionales"),
      T("Fast, responsive UI", "Interface rápida e responsiva", "Interfaz rápida y responsiva"),
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
  }),
  P({
    id: "style-fashion-shopping",
    name: "Style",
    kind: "mobile",
    ai: false,
    industry: "fashion",
    platforms: APP,
    accent: "#C9A46A",
    tagline: T("Fashion shopping, made easy", "Moda online, sem complicação", "Moda online, sin complicaciones"),
    desc: T(
      "A fashion shopping app to discover the latest trends, save favourites, unlock exclusive deals and check out securely, live on the App Store and Google Play.",
      "Um app de moda para descobrir tendências, salvar favoritos, aproveitar ofertas exclusivas e finalizar a compra com segurança, publicado na App Store e no Google Play.",
      "Una app de moda para descubrir tendencias, guardar favoritos, acceder a ofertas exclusivas y pagar con seguridad, publicada en App Store y Google Play.",
    ),
    features: [
      T("500+ products, 10K+ customers", "500+ produtos, 10 mil+ clientes", "500+ productos, 10 mil+ clientes"),
      T("Wishlist & exclusive deals", "Favoritos e ofertas exclusivas", "Favoritos y ofertas exclusivas"),
      T("Secure checkout", "Checkout seguro", "Pago seguro"),
    ],
    stack: ["React Native", "Expo", "Node.js", "MongoDB", "Stripe"],
  }),
  P({
    id: "toothcare-dental",
    name: "Toothcare",
    kind: "web",
    ai: false,
    industry: "health",
    platforms: WEB,
    accent: "#1AA6D9",
    tagline: T("Modern dental care, beautifully online", "Odontologia moderna, linda online", "Odontología moderna, preciosa online"),
    desc: T(
      "A responsive clinic experience for services, specialists, appointments and patient education.",
      "Uma experiência responsiva de clínica para serviços, especialistas, agendamentos e educação do paciente.",
      "Una experiencia de clínica responsiva para servicios, especialistas, citas y educación del paciente.",
    ),
    features: [
      T("Qualified dentist profiles", "Perfis de dentistas", "Perfiles de odontólogos"),
      T("Appointment requests", "Pedidos de agendamento", "Solicitud de citas"),
      T("Patient education blog", "Blog para pacientes", "Blog para pacientes"),
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  }),
  P({
    id: "passion-for-cooking",
    name: "Passion for Cooking",
    kind: "web",
    ai: true,
    industry: "food",
    platforms: WEB,
    accent: "#D8372E",
    tagline: T("Recipes, kitchen tips and chef inspiration", "Receitas, dicas e inspiração de chefs", "Recetas, trucos y la inspiración de chefs"),
    desc: T(
      "A cooking platform for recipes, kitchen tips and chef inspiration, with video lessons and an AI recipe assistant.",
      "Uma plataforma de culinária com receitas, dicas de cozinha e inspiração de chefs, com videoaulas e um assistente de receitas com IA.",
      "Una plataforma de cocina con recetas, trucos y la inspiración de chefs, con videoclases y un asistente de recetas con IA.",
    ),
    features: [
      T("Chef profiles & recipes", "Perfis de chefs e receitas", "Perfiles de chefs y recetas"),
      T("Video lessons via YouTube API", "Videoaulas via YouTube API", "Videoclases vía YouTube API"),
      T("AI recipe suggestions", "Sugestões de receitas com IA", "Sugerencias de recetas con IA"),
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "OpenAI API", "YouTube Data API"],
  }),
  P({
    id: "dental-clinic-manager",
    name: "Dental Clinic Manager",
    kind: "mobile",
    ai: false,
    industry: "health",
    platforms: APP,
    accent: "#2F7DF6",
    tagline: T("Clinic management, in your pocket", "Gestão da clínica no bolso", "Gestión de la clínica en el bolsillo"),
    desc: T(
      "A React Native app for dental clinics: dashboard, appointments, patients, treatments and billing, backed by modular services with JWT/OAuth authentication.",
      "Um app em React Native para clínicas odontológicas: painel, agenda, pacientes, tratamentos e faturamento, com serviços modulares e autenticação JWT/OAuth.",
      "Una app en React Native para clínicas dentales: panel, citas, pacientes, tratamientos y facturación, con servicios modulares y autenticación JWT/OAuth.",
    ),
    features: [
      T("Appointments & patient records", "Agenda e prontuários", "Citas e historiales"),
      T("Treatment plans & billing", "Planos de tratamento e faturamento", "Tratamientos y facturación"),
      T("Auth, patient & billing services", "Serviços de auth, pacientes e cobrança", "Servicios de auth, pacientes y cobros"),
    ],
    stack: ["React Native", "TypeScript", "NestJS", "REST", "Authentication (JWT/OAuth)", "PostgreSQL"],
  }),
  P({
    id: "law-firm",
    name: "Law Firm",
    kind: "web",
    ai: false,
    industry: "legal",
    platforms: WEB,
    accent: "#B98A2F",
    tagline: T("A website for a trusted law firm", "Site para um escritório de confiança", "Sitio para un despacho de confianza"),
    desc: T(
      "A modern, elegant website that builds trust, showcases practice areas, highlights successful cases and makes it easy for clients to get in touch.",
      "Um site moderno e elegante que transmite confiança, apresenta áreas de atuação, destaca casos de sucesso e facilita o contato de clientes.",
      "Un sitio moderno y elegante que transmite confianza, presenta áreas de práctica, destaca casos de éxito y facilita el contacto de los clientes.",
    ),
    features: [
      T("Practice areas & case studies", "Áreas de atuação e casos", "Áreas de práctica y casos"),
      T("SEO-optimised, fast & secure", "Rápido, seguro e otimizado para SEO", "Rápido, seguro y optimizado para SEO"),
      T("Attorney profiles", "Perfis dos advogados", "Perfiles de abogados"),
    ],
    stack: ["React.js", "TypeScript", "Redux", "Tailwind CSS", "Node.js"],
  }),
  P({
    id: "risotto-restaurant",
    name: "Risotto",
    kind: "web",
    ai: false,
    industry: "food",
    platforms: WEB,
    accent: "#E46A1F",
    tagline: T("Modern restaurant experience", "Experiência moderna de restaurante", "Experiencia moderna de restaurante"),
    desc: T(
      "A responsive dining, menu and reservation platform for an Italian kitchen, from chef's menu to booking a table.",
      "Uma plataforma responsiva de cardápio e reservas para uma cozinha italiana, do menu do chef à reserva de mesa.",
      "Una plataforma responsiva de menú y reservas para una cocina italiana, del menú del chef a la reserva de mesa.",
    ),
    features: [
      T("Chef's menu by category", "Menu do chef por categoria", "Menú del chef por categoría"),
      T("Table booking & opening hours", "Reservas e horários", "Reservas y horarios"),
      T("Mobile-first layout", "Layout mobile-first", "Diseño mobile-first"),
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  }),
  P({
    id: "wellspa-spa",
    name: "WellSpa",
    kind: "web",
    ai: false,
    industry: "beauty",
    platforms: WEB,
    accent: "#C8613A",
    tagline: T("Spa & wellness, beautifully booked", "Spa e bem-estar com agendamento fácil", "Spa y bienestar con reservas fáciles"),
    desc: T(
      "A modern, elegant website for a spa and wellness centre, designed to provide a relaxing and intuitive booking experience.",
      "Um site moderno e elegante para um spa, pensado para oferecer uma experiência de agendamento relaxante e intuitiva.",
      "Un sitio moderno y elegante para un spa, pensado para ofrecer una experiencia de reserva relajante e intuitiva.",
    ),
    features: [
      T("Easy online booking", "Agendamento online fácil", "Reserva online fácil"),
      T("Service catalogue", "Catálogo de serviços", "Catálogo de servicios"),
      T("Perfect on any device", "Perfeito em qualquer tela", "Perfecto en cualquier pantalla"),
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "MongoDB", "Vercel"],
  }),
  P({
    id: "topmodel-agency",
    name: "TopModel",
    kind: "web",
    ai: false,
    industry: "fashion",
    platforms: WEB,
    accent: "#8A6A4A",
    tagline: T("Modern model agency", "Agência de modelos moderna", "Agencia de modelos moderna"),
    desc: T(
      "A refined digital experience connecting talent, portfolios and agency services for a fashion model agency.",
      "Uma experiência digital refinada que conecta talentos, portfólios e serviços de uma agência de modelos.",
      "Una experiencia digital refinada que conecta talentos, portafolios y servicios de una agencia de modelos.",
    ),
    features: [
      T("Talent portfolios", "Portfólios de talentos", "Portafolios de talentos"),
      T("Editorial layouts", "Layouts editoriais", "Diseños editoriales"),
      T("Casting applications", "Inscrições para casting", "Inscripciones a castings"),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  }),
  P({
    id: "occupy-corporate",
    name: "OCCUPY",
    kind: "web",
    ai: false,
    industry: "corporate",
    platforms: WEB,
    accent: "#6FB33C",
    tagline: T("Modern corporate platform", "Plataforma corporativa moderna", "Plataforma corporativa moderna"),
    desc: T(
      "A modern corporate platform for teams, services and editorial content, with a newsletter and a flexible page system.",
      "Uma plataforma corporativa moderna para equipes, serviços e conteúdo editorial, com newsletter e um sistema de páginas flexível.",
      "Una plataforma corporativa moderna para equipos, servicios y contenido editorial, con newsletter y un sistema de páginas flexible.",
    ),
    features: [
      T("Team & services pages", "Páginas de equipe e serviços", "Páginas de equipo y servicios"),
      T("Editorial blog & newsletter", "Blog editorial e newsletter", "Blog editorial y newsletter"),
      T("Reusable section system", "Sistema de seções reutilizáveis", "Sistema de secciones reutilizables"),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  }),
  P({
    id: "wiser-university",
    name: "Wiser University",
    kind: "web",
    ai: false,
    industry: "education",
    platforms: WEB,
    accent: "#2A4C8F",
    tagline: T("A university, online", "A universidade, online", "La universidad, online"),
    desc: T(
      "A university website for courses, programmes and admissions, with a dark, focused interface that works on every screen.",
      "Um site universitário para cursos, programas e inscrições, com uma interface escura e focada que funciona em qualquer tela.",
      "Un sitio universitario para cursos, programas y admisiones, con una interfaz oscura y enfocada que funciona en cualquier pantalla.",
    ),
    features: [
      T("Course catalogue", "Catálogo de cursos", "Catálogo de cursos"),
      T("Online applications", "Inscrições online", "Admisiones online"),
      T("Responsive on every device", "Responsivo em qualquer dispositivo", "Responsivo en cualquier dispositivo"),
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "Node.js"],
  }),
  P({
    id: "nurture-education",
    name: "Nurture",
    kind: "web",
    ai: false,
    industry: "education",
    platforms: WEB,
    accent: "#2FB36B",
    tagline: T("Learning centre for your kids", "Centro de aprendizagem para crianças", "Centro de aprendizaje para niños"),
    desc: T(
      "A warm, colourful website for a children's learning centre: programmes, teachers, gallery and enrolment.",
      "Um site acolhedor e colorido para um centro de aprendizagem infantil: programas, professores, galeria e matrículas.",
      "Un sitio cálido y colorido para un centro de aprendizaje infantil: programas, docentes, galería e inscripciones.",
    ),
    features: [
      T("Programmes & classes", "Programas e turmas", "Programas y clases"),
      T("Teacher profiles", "Perfis dos professores", "Perfiles de docentes"),
      T("Enrolment requests", "Pedidos de matrícula", "Solicitudes de inscripción"),
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "Node.js"],
  }),
];

/** Normalised key so "Flutter (Dart)" in the skills list matches "Flutter (Dart)" here, etc. */
export const techKey = (name: string) => name.replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase();

/** How many projects use each technology (by normalised key). */
export const TECH_USE: Record<string, number> = PROJECTS.reduce<Record<string, number>>((acc, p) => {
  for (const s of p.stack) acc[techKey(s)] = (acc[techKey(s)] ?? 0) + 1;
  return acc;
}, {});

export const usesTech = (p: Project, tech: string) => p.stack.some((s) => techKey(s) === techKey(tech));

export type ProjectFilter = "all" | Kind | "ai";
export const matchFilter = (p: Project, f: ProjectFilter) => f === "all" || (f === "ai" ? p.ai : p.kind === f);

/** Ask the showcase to filter by a technology (from a skill chip or a project's stack). */
export const TECH_EVENT = "ds:tech";
export function showProjectsWith(tech: string) {
  window.dispatchEvent(new CustomEvent(TECH_EVENT, { detail: tech }));
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
