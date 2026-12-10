import type { IconName } from "@/components/icon-paths";

/**
 * Configuração única da Moura Construction Group.
 * Header, rodapé, páginas, CTAs e dados estruturados leem este arquivo.
 *
 * Não preencher endereço, horário, preços, avaliações, licenças, seguros
 * ou outras credenciais sem confirmação. Cidades são área atendida, não sede.
 *
 * Logos: recorte da assinatura horizontal e da marca quadrada enviadas
 * em public/WhatsApp. O fundo preto foi removido para assentar no header
 * e no rodapé. Mockups de cartão, uniforme, caminhonete e fachada não
 * entram como obras.
 * Fotos em public/work ilustram cada serviço. A galeria de projetos
 * continua vazia até o Victor aprovar fotos de obras reais.
 */

export type MediaImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type HeroImage = MediaImage & {
  objectPosition?: string;
};

const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

export const siteUrl = configuredSiteUrl;

export const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const allowIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  !isPreviewDeployment &&
  siteUrl.startsWith("https://") &&
  !siteUrl.includes("localhost") &&
  !siteUrl.includes("127.0.0.1");

const heroImage: HeroImage = {
  src: "/work/crown-hero.jpg",
  alt: "White crown molding along the joint where the living room walls meet the ceiling",
  width: 1280,
  height: 720,
  objectPosition: "center 22%",
};

const crownRoomImage: MediaImage = {
  src: "/work/crown-room.jpg",
  alt: "Crown molding continuing around the ceiling line of a dining room",
  width: 1152,
  height: 864,
  caption: "The molding follows the ceiling from wall to wall.",
};

const crownDetailImage: MediaImage = {
  src: "/work/crown-detail.jpg",
  alt: "Close view of a mitered crown molding corner where the wall meets the ceiling",
  width: 1152,
  height: 864,
  caption: "Inside corners are cut so the profile continues around the room.",
};

const doorImage: MediaImage = {
  src: "/work/interior-door.jpg",
  alt: "Interior door with casing that meets the baseboard",
  width: 1152,
  height: 864,
  caption: "The casing frames the opening and meets the baseboard.",
};

const trimImage: MediaImage = {
  src: "/work/baseboard-trim.jpg",
  alt: "White baseboard meeting door casing and window trim",
  width: 1152,
  height: 864,
  caption: "Baseboard, door casing, and window trim in one finish.",
};

const accentImage: MediaImage = {
  src: "/work/accent-wall.jpg",
  alt: "Accent wall with decorative panel molding and a shiplap center",
  width: 1152,
  height: 864,
  caption: "Decorative molding and shiplap on a single wall.",
};

export const site = {
  name: "Moura Construction Group",
  contactName: "Victor Moura",
  tagline: "Finish Carpentry Specialists",
  serviceLine: "Serving Southwest Florida.",
  region: "Southwest Florida",
  phoneDisplay: "(407) 715-7206",
  phoneE164: "+14077157206",
  telHref: "tel:+14077157206",
  smsHref: "sms:+14077157206",
  email: "mouraconstructiongroup@outlook.com",
  emailHref: "mailto:mouraconstructiongroup@outlook.com",
  locale: "en-US",
  description:
    "Moura Construction Group specializes in finish carpentry for homes in Southwest Florida. From crown molding and interior doors to baseboards, trim, and custom accent walls, we focus on the details that bring a room together.",
  social: {
    instagram: "https://www.instagram.com/mouraconstructiongroup/",
    facebook: "",
    googleBusiness: "",
  },
  agency: {
    credit: "Produzida com💚por CAMALY",
    name: "CAMALY",
    href: "https://camaly.com.br/",
  },
  brand: {
    logoHorizontal: "/brand/logo-horizontal.png",
    logoSquare: "/brand/logo-square.png",
  },
  /** Mapa somente com um recurso oficial aprovado. Vazio oculta o mapa. */
  serviceAreaMapUrl: "",
  media: {
    hero: heroImage,
    crownRoom: crownRoomImage,
    crownDetail: crownDetailImage,
    portrait: null as MediaImage | null,
    doors: [doorImage],
    trim: [trimImage],
    accentWalls: [accentImage],
  },
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
};

export type ProjectCategory =
  | "crown-molding"
  | "interior-doors"
  | "baseboards-and-trim"
  | "accent-walls";

export type ServiceId =
  | "crown-molding"
  | "interior-doors"
  | "baseboards-and-trim"
  | "custom-accent-walls";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  caption: string;
  city?: string;
  width: number;
  height: number;
  videoUrl?: string;
  reelUrl?: string;
};

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "crown-molding", label: "Crown Molding" },
  { id: "interior-doors", label: "Interior Doors" },
  { id: "baseboards-and-trim", label: "Baseboards & Trim" },
  { id: "accent-walls", label: "Accent Walls" },
];

/** Incluir um item só depois que o Victor aprovar a foto. */
export const projects: Project[] = [];

export function publishedProjects() {
  return projects.filter(
    (project) => project.id && project.title && project.image && project.alt && project.caption,
  );
}

export function featuredProjects() {
  const published = publishedProjects();
  const crown = published.filter((project) => project.category === "crown-molding");
  const rest = published.filter((project) => project.category !== "crown-molding");
  return [...crown, ...rest].slice(0, 6);
}

export function categoryLabel(id: ProjectCategory) {
  return projectCategories.find((category) => category.id === id)?.label ?? id;
}

export type ServiceContent = {
  id: ServiceId;
  href: string;
  navLabel: string;
  linkLabel: string;
  icon: IconName;
  cardImage: MediaImage;
  homeCard?: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  scopeTitle: string;
  scope: string[];
  estimate: string[];
  images: () => MediaImage[];
};

export const services: ServiceContent[] = [
  {
    id: "crown-molding",
    href: "/services/crown-molding",
    navLabel: "Crown Molding",
    linkLabel: "Explore Crown Molding",
    icon: "rulers",
    cardImage: crownRoomImage,
    h1: "Crown Molding Installation in Southwest Florida",
    metaTitle: "Crown Molding Installation in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Crown molding installation for homes in Southwest Florida. Moura Construction Group finishes the line where the wall meets the ceiling. Text your city, rooms, and ceiling photos for an estimate.",
    lede: "Crown molding is the trim installed where the walls meet the ceiling. It finishes that joint and gives the top of the room a continuous line. Moura Construction Group installs it in homes throughout Southwest Florida.",
    scopeTitle: "Where crown molding sits",
    scope: [
      "Crown molding follows the ceiling line around a room. It covers the transition between the wall and the ceiling, so the two surfaces meet in a finished profile instead of a plain joint.",
      "Inside and outside corners are cut so the profile continues around the room. When casing and baseboard are part of the same project, the crown should relate to the trim already in the space.",
      "The work is planned room by room. A bedroom, a hallway, and an open living area can share one profile, or each room can use a profile you already have in mind.",
    ],
    estimate: [
      "Your city",
      "The rooms you are updating",
      "Photos of the ceiling, including the corners",
      "A profile reference, if you already have one",
    ],
    images: () =>
      [site.media.crownRoom, site.media.crownDetail].filter((image): image is MediaImage =>
        Boolean(image),
      ),
  },
  {
    id: "interior-doors",
    href: "/services/interior-doors",
    navLabel: "Interior Doors",
    linkLabel: "Interior door installation",
    icon: "door-open",
    cardImage: doorImage,
    homeCard: "Interior door installation with casing that ties into the surrounding trim.",
    h1: "Interior Door Installation",
    metaTitle: "Interior Door Installation in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Interior door installation in Southwest Florida, with casing that meets the surrounding trim. Send the number of doors, photos of the openings, and any style references.",
    lede: "Interior doors and their casing are part of the same finish. The casing frames the opening and should meet the baseboard and the other trim in the room so the doorway looks built in.",
    scopeTitle: "Doors and the trim around them",
    scope: [
      "We install interior doors and fit the casing around the opening. The casing is what ties the door to the wall and to the trim already in the room.",
      "A door next to existing baseboard or window casing should share that finished line. Photos of the openings, and of the trim you want the casing to meet, show us the condition of the space.",
      "Tell us how many doors are included and whether you already have a style reference.",
    ],
    estimate: [
      "How many doors",
      "Photos of the openings",
      "A style reference, if you have one",
      "Your city",
    ],
    images: () => site.media.doors,
  },
  {
    id: "baseboards-and-trim",
    href: "/services/baseboards-and-trim",
    navLabel: "Baseboards & Trim",
    linkLabel: "Baseboard and trim installation",
    icon: "bounding-box",
    cardImage: trimImage,
    homeCard:
      "Baseboards, door and window casing, and trim that give each room a consistent finish.",
    h1: "Baseboard & Trim Installation",
    metaTitle: "Baseboard & Trim Installation in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Baseboard and trim installation in Southwest Florida, including door and window casing. Send photos of the rooms and of the finishes already in the house.",
    lede: "Baseboards, door casing, and window casing finish the edges of a room. Installed together, they give the walls, the openings, and the floor a consistent meeting point.",
    scopeTitle: "Baseboards and casing",
    scope: [
      "Baseboards run along the bottom of the wall, where the wall meets the floor. Door and window casing frames those openings.",
      "When the profiles match, the room reads as one finish. Photos of the rooms and of the trim already in the house show what the new work needs to meet.",
      "Crown molding is the trim at the ceiling and has its own page. If you want both, say so when you text and we can look at them together.",
    ],
    estimate: [
      "Your city",
      "Photos of the rooms",
      "Photos of the existing baseboards, door casing, and window casing",
      "Which rooms you want updated",
    ],
    images: () => site.media.trim,
  },
  {
    id: "custom-accent-walls",
    href: "/services/custom-accent-walls",
    navLabel: "Custom Accent Walls",
    linkLabel: "Custom accent walls",
    icon: "grid-1x2",
    cardImage: accentImage,
    homeCard: "Personalize a room with decorative molding, paneling, or shiplap.",
    h1: "Custom Accent Walls",
    metaTitle: "Custom Accent Walls in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Custom accent walls in Southwest Florida with decorative molding, paneling, or shiplap. Send a photo of the wall, approximate dimensions, and a visual reference.",
    lede: "An accent wall is one wall treated differently from the rest of the room. We build that treatment with decorative molding, paneling, or shiplap, working from the wall you have and the reference you send.",
    scopeTitle: "Molding, paneling, and shiplap",
    scope: [
      "Decorative molding builds a pattern of trim on the wall. Paneling covers the wall in framed sections. Shiplap uses horizontal boards with a narrow joint between them.",
      "These are different ways to finish a single wall. A photo of the wall, and a visual reference if you have one, shows which direction you want.",
      "Approximate width and height are enough to start. The photos let us confirm the layout before the work is scheduled.",
    ],
    estimate: [
      "A photo of the wall",
      "Approximate width and height",
      "A visual reference, if you have one",
      "Your city",
    ],
    images: () => site.media.accentWalls,
  },
];

export function serviceById(id: ServiceId) {
  const service = services.find((item) => item.id === id);
  if (!service) {
    throw new Error(`Unknown service: ${id}`);
  }
  return service;
}

export const cities: { name: string; text: string }[] = [
  {
    name: "Fort Myers",
    text: "Finish carpentry for houses in Fort Myers, including crown molding at the ceiling line, interior doors, baseboards, trim, and accent walls.",
  },
  {
    name: "North Fort Myers",
    text: "North Fort Myers is part of the same Southwest Florida service area. Text the city with your photos and the rooms you want updated.",
  },
  {
    name: "Cape Coral",
    text: "We install interior finish carpentry in Cape Coral homes, from a run of crown molding to doors, baseboards, and trim.",
  },
  {
    name: "Naples",
    text: "Naples homeowners can request crown molding, interior doors, baseboards, trim, and custom accent walls. Send the city with the photos so we can confirm the trip.",
  },
  {
    name: "Bonita Springs",
    text: "Bonita Springs is one of the Southwest Florida cities where we install finish carpentry in homes.",
  },
  {
    name: "Sanibel",
    text: "We take finish carpentry work on Sanibel. Text your location and a few photos so we can confirm timing for the island.",
  },
  {
    name: "Captiva",
    text: "Captiva is part of the area we serve. Share the project and your location, and we will confirm whether we can schedule it.",
  },
  {
    name: "Lehigh Acres",
    text: "Homes in Lehigh Acres can be updated with crown molding, interior doors, baseboards, trim, and accent walls. Start with the city and photos of the space.",
  },
];

export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

export const primaryNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: services.map((service) => ({ href: service.href, label: service.navLabel })),
  },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

export const publicPaths = [
  "/",
  "/services",
  ...services.map((service) => service.href),
  "/projects",
  "/about",
  "/service-areas",
  "/contact",
];

export type SocialLink = {
  href: string;
  label: string;
  icon: IconName;
};

export function activeSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [];
  if (site.social.instagram) {
    links.push({
      href: site.social.instagram,
      label: "Moura Construction Group on Instagram",
      icon: "instagram",
    });
  }
  if (site.social.facebook) {
    links.push({
      href: site.social.facebook,
      label: "Moura Construction Group on Facebook",
      icon: "facebook",
    });
  }
  if (site.social.googleBusiness) {
    links.push({
      href: site.social.googleBusiness,
      label: "Moura Construction Group on Google",
      icon: "google",
    });
  }
  return links;
}

export function absoluteUrl(path: string) {
  if (!siteUrl) return undefined;
  return new URL(path, `${siteUrl}/`).toString();
}
