import type { IconName } from "@/components/icon-paths";

/**
 * Configuração única da Moura Construction Group.
 * Header, rodapé, páginas, CTAs e dados estruturados leem este arquivo.
 *
 * Não preencher endereço, horário, preços, licenças, seguros ou outras
 * credenciais sem confirmação. Cidades são área atendida, não sede.
 * Depoimentos vêm de Moura_Reviews. A nota 5,0 de 25 não entra: ela é do
 * perfil Crown Doctor LLC em julho de 2024, não uma nota atual da Moura.
 *
 * Logos: recorte da assinatura horizontal e da marca quadrada enviadas
 * em public/WhatsApp. O fundo preto foi removido para assentar no header
 * e no rodapé. Mockups de cartão, uniforme, caminhonete e fachada não
 * entram como obras.
 * As fotos em public/work são visuais modernos do tipo de acabamento.
 * Não são registros de um endereço, e não levam cidade nem antes/depois.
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
  src: "/work/modern-hero.jpg",
  alt: "Living room with white crown molding, French doors, and a water view",
  width: 1280,
  height: 720,
  objectPosition: "center center",
};

const crownRoomImage: MediaImage = {
  src: "/work/modern-crown-room.jpg",
  alt: "Bright living room with crown molding wrapping a tray ceiling",
  width: 1152,
  height: 864,
  caption: "Crown molding follows the tray ceiling around the room.",
};

const crownDetailImage: MediaImage = {
  src: "/work/modern-crown-corner.jpg",
  alt: "Close view of white crown molding turning a ceiling corner",
  width: 1152,
  height: 864,
  caption: "The crown profile, where the ceiling turns the corner.",
};

const doorImage: MediaImage = {
  src: "/work/modern-doors.jpg",
  alt: "White interior door with thick casing in a bright hallway",
  width: 1152,
  height: 864,
  caption: "An interior door framed with casing that meets the trim.",
};

const trimImage: MediaImage = {
  src: "/work/modern-baseboard.jpg",
  alt: "Tall white baseboard meeting a light wood floor at a cased opening",
  width: 1152,
  height: 864,
  caption: "Baseboard running into a cased opening.",
};

const wainscotImage: MediaImage = {
  src: "/work/modern-wainscot.jpg",
  alt: "White raised-panel wainscoting and chair rail in an entry",
  width: 1152,
  height: 864,
  caption: "Raised-panel wainscoting along the entry.",
};

const accentImage: MediaImage = {
  src: "/work/modern-accent.jpg",
  alt: "Warm white fluted accent wall in a bright living room",
  width: 1152,
  height: 864,
  caption: "A fluted panel accent wall.",
};

const accentGridImage: MediaImage = {
  src: "/work/modern-grid.jpg",
  alt: "Picture-frame grid molding on a soft greige bedroom wall",
  width: 1152,
  height: 864,
  caption: "Grid molding across one wall.",
};

const hallwayImage: MediaImage = {
  src: "/work/modern-hallway.jpg",
  alt: "Hallway with raised panel molding, crown, and baseboard",
  width: 1152,
  height: 864,
  caption: "Panel molding, crown, and baseboard in one hallway.",
};

const woodPlanksImage: MediaImage = {
  src: "/work/modern-planks.jpg",
  alt: "Light wood tongue-and-groove ceiling meeting white crown molding",
  width: 1152,
  height: 864,
  caption: "Tongue-and-groove boards finished with crown.",
};

const ceilingImage: MediaImage = {
  src: "/work/modern-porch.jpg",
  alt: "White tongue-and-groove ceiling on a covered lanai facing the water",
  width: 1152,
  height: 864,
  caption: "Tongue-and-groove boards on a covered lanai.",
};

const fireplaceAfterImage: MediaImage = {
  src: "/work/modern-fireplace.jpg",
  alt: "Modern fireplace with a wood mantel and crown molding above",
  width: 1152,
  height: 864,
  caption: "A fireplace wall with a wood mantel and crown above.",
};

const beamsImage: MediaImage = {
  src: "/work/modern-beams.jpg",
  alt: "Whitewashed wood beams crossing a ceiling with crown molding",
  width: 1152,
  height: 864,
  caption: "Wood beams crossing a ceiling finished with crown.",
};

const windowImage: MediaImage = {
  src: "/work/modern-window.jpg",
  alt: "Tall window with white casing, a deep sill, and a wood valance",
  width: 1152,
  height: 864,
  caption: "Window casing, sill, and a wood valance.",
};

const paintingImage: MediaImage = {
  src: "/work/modern-painting.jpg",
  alt: "Living room with freshly painted white walls, crown molding, and baseboards",
  width: 1152,
  height: 864,
  caption: "Interior paint with the trim left crisp.",
};

const closetImage: MediaImage = {
  src: "/work/modern-closet.jpg",
  alt: "Walk-in closet with white custom built-in cabinets and shelves",
  width: 1152,
  height: 864,
  caption: "A custom closet with built-in cabinets and open shelves.",
};

const islandImage: MediaImage = {
  src: "/work/modern-island.jpg",
  alt: "White paneled kitchen island with a pale stone top",
  width: 1152,
  height: 864,
  caption: "A paneled kitchen island.",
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
    "Moura Construction Group installs custom finish carpentry and painting for homes across Southwest Florida. Crown molding is the specialty. We also build interior doors, baseboards, trim, accent walls, closets and built-ins, tongue-and-groove and shiplap ceilings, wood beams, fireplaces, and window finishes. Interior and exterior painting can be booked on its own. Complete kitchen and bathroom remodeling, flooring, backsplash, and wallpaper are available as well.",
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
    trim: [wainscotImage, trimImage],
    accentWalls: [accentImage, accentGridImage, hallwayImage, woodPlanksImage],
    ceilings: [ceilingImage],
    fireplaces: [fireplaceAfterImage, beamsImage],
    windows: [windowImage],
    islands: [islandImage],
    walkthrough: "/media/finish-walkthrough.mp4",
    portfolioCatalog: "/catalogs/moura-portfolio.pdf",
  },
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
};

export type ProjectCategory =
  | "crown-molding"
  | "interior-doors"
  | "baseboards-and-trim"
  | "accent-walls"
  | "ceilings"
  | "fireplaces"
  | "window-finishes"
  | "custom-islands";

export type ServiceId =
  | "crown-molding"
  | "interior-doors"
  | "baseboards-and-trim"
  | "custom-accent-walls"
  | "ceilings"
  | "wood-beams-and-fireplaces"
  | "window-finishes"
  | "custom-closets"
  | "painting";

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
  { id: "accent-walls", label: "Accent Walls" },
  { id: "ceilings", label: "Ceilings" },
  { id: "fireplaces", label: "Fireplaces" },
  { id: "baseboards-and-trim", label: "Baseboards & Trim" },
  { id: "interior-doors", label: "Interior Doors" },
  { id: "window-finishes", label: "Window Finishes" },
  { id: "custom-islands", label: "Custom Islands" },
];

/** Galeria 01 da pasta Moura_Website. Crown Molding 01 abre a sequência. */
export const projects: Project[] = [
  {
    id: "crown-tray-room",
    title: "Crown Molding Around the Room",
    category: "crown-molding",
    image: crownRoomImage.src,
    alt: crownRoomImage.alt,
    caption: crownRoomImage.caption ?? "",
    width: crownRoomImage.width,
    height: crownRoomImage.height,
  },
  {
    id: "crown-tray-corner",
    title: "Crown Molding at the Corner",
    category: "crown-molding",
    image: crownDetailImage.src,
    alt: crownDetailImage.alt,
    caption: crownDetailImage.caption ?? "",
    width: crownDetailImage.width,
    height: crownDetailImage.height,
  },
  {
    id: "coffered-beams",
    title: "Coffered Wood Beams",
    category: "ceilings",
    image: "/work/pairs/beams-after.jpg",
    alt: "Living room ceiling after white coffered wood beams were installed",
    caption: "Coffered wood beams over a living room that opens to the kitchen.",
    width: 3024,
    height: 4032,
  },
  {
    id: "slat-feature-wall",
    title: "Slat Feature Wall",
    category: "accent-walls",
    image: "/work/real/slat-wall.jpg",
    alt: "Finished light wood slat wall with a chair rail",
    caption: "A full slat wall with a chair rail.",
    width: 4032,
    height: 3024,
  },
  {
    id: "slat-closet-wall",
    title: "Slat Closet Wall",
    category: "accent-walls",
    image: "/work/pairs/slats-after.jpg",
    alt: "Closet wall finished in light wood slats, with the doors covered",
    caption: "Slat panels over a closet wall, with the doors finished to match.",
    width: 3024,
    height: 4032,
  },
  {
    id: "dining-panel-wall",
    title: "Dining Room Panels",
    category: "accent-walls",
    image: "/work/real/dining-panels.jpg",
    alt: "Dining room with blue walls and white picture-frame molding",
    caption: "Picture-frame molding around a dining room.",
    width: 4032,
    height: 3024,
  },
  {
    id: "office-geometric-wall",
    title: "Geometric Accent Wall",
    category: "accent-walls",
    image: "/work/pairs/office-after.jpg",
    alt: "Office wall finished with a dark geometric wood pattern",
    caption: "A geometric wood pattern on an office wall.",
    width: 4032,
    height: 3024,
  },
  {
    id: "porch-tongue-groove",
    title: "Tongue-and-Groove Porch Ceiling",
    category: "ceilings",
    image: "/work/real/porch-ceiling.jpg",
    alt: "Entry porch with a stained tongue-and-groove wood ceiling",
    caption: "Stained tongue-and-groove boards on an entry porch ceiling.",
    width: 4032,
    height: 3024,
  },
  {
    id: "stair-tongue-groove",
    title: "Tongue-and-Groove Stair Ceiling",
    category: "ceilings",
    image: "/work/real/stair-ceiling.jpg",
    alt: "Stair opening finished with a stained tongue-and-groove wood ceiling",
    caption: "Tongue-and-groove boards on a stair ceiling.",
    width: 3024,
    height: 4032,
  },
  {
    id: "fireplace-after",
    title: "Fireplace Wall",
    category: "fireplaces",
    image: fireplaceAfterImage.src,
    alt: fireplaceAfterImage.alt,
    caption: fireplaceAfterImage.caption ?? "",
    width: fireplaceAfterImage.width,
    height: fireplaceAfterImage.height,
  },
  {
    id: "wood-beams",
    title: "Wood Beams",
    category: "ceilings",
    image: beamsImage.src,
    alt: beamsImage.alt,
    caption: beamsImage.caption ?? "",
    width: beamsImage.width,
    height: beamsImage.height,
  },
  {
    id: "media-wall",
    title: "Fluted Accent Wall",
    category: "accent-walls",
    image: accentImage.src,
    alt: accentImage.alt,
    caption: accentImage.caption ?? "",
    width: accentImage.width,
    height: accentImage.height,
  },
  {
    id: "grid-molding",
    title: "Grid Molding",
    category: "accent-walls",
    image: accentGridImage.src,
    alt: accentGridImage.alt,
    caption: accentGridImage.caption ?? "",
    width: accentGridImage.width,
    height: accentGridImage.height,
  },
  {
    id: "hallway-panels",
    title: "Hallway Panels",
    category: "accent-walls",
    image: hallwayImage.src,
    alt: hallwayImage.alt,
    caption: hallwayImage.caption ?? "",
    width: hallwayImage.width,
    height: hallwayImage.height,
  },
  {
    id: "wood-planks",
    title: "Wood Plank Ceiling Detail",
    category: "ceilings",
    image: woodPlanksImage.src,
    alt: woodPlanksImage.alt,
    caption: woodPlanksImage.caption ?? "",
    width: woodPlanksImage.width,
    height: woodPlanksImage.height,
  },
  {
    id: "porch-ceiling",
    title: "Tongue-and-Groove Porch Ceiling",
    category: "ceilings",
    image: ceilingImage.src,
    alt: ceilingImage.alt,
    caption: ceilingImage.caption ?? "",
    width: ceilingImage.width,
    height: ceilingImage.height,
  },
  {
    id: "entry-doors",
    title: "Interior Door and Casing",
    category: "interior-doors",
    image: doorImage.src,
    alt: doorImage.alt,
    caption: doorImage.caption ?? "",
    width: doorImage.width,
    height: doorImage.height,
  },
  {
    id: "wainscot-detail",
    title: "Raised-Panel Wainscoting",
    category: "baseboards-and-trim",
    image: wainscotImage.src,
    alt: wainscotImage.alt,
    caption: wainscotImage.caption ?? "",
    width: wainscotImage.width,
    height: wainscotImage.height,
  },
  {
    id: "baseboard-arch",
    title: "Baseboard at the Arch",
    category: "baseboards-and-trim",
    image: trimImage.src,
    alt: trimImage.alt,
    caption: trimImage.caption ?? "",
    width: trimImage.width,
    height: trimImage.height,
  },
  {
    id: "window-casing",
    title: "Window Casing and Sill",
    category: "window-finishes",
    image: windowImage.src,
    alt: windowImage.alt,
    caption: windowImage.caption ?? "",
    width: windowImage.width,
    height: windowImage.height,
  },
  {
    id: "kitchen-island",
    title: "Paneled Kitchen Island",
    category: "custom-islands",
    image: islandImage.src,
    alt: islandImage.alt,
    caption: islandImage.caption ?? "",
    width: islandImage.width,
    height: islandImage.height,
  },
];

export function publishedProjects() {
  return projects.filter(
    (project) => project.id && project.title && project.image && project.alt && project.caption,
  );
}

export function featuredProjects() {
  const published = publishedProjects();
  const order = [
    "crown-tray-room",
    "crown-tray-corner",
    "fireplace-after",
    "porch-ceiling",
    "media-wall",
    "window-casing",
  ];
  return order.flatMap((id) => {
    const project = published.find((item) => item.id === id);
    return project ? [project] : [];
  });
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
  cardImage?: MediaImage;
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
    lede: "Crown molding is the trim where the wall meets the ceiling. It closes that joint and gives the room a finished line. We install it in homes throughout Southwest Florida.",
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
    lede: "A new interior door should look like it belongs in the room. We hang the door and fit casing that meets the baseboard and the rest of the trim.",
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
    cardImage: wainscotImage,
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
  {
    id: "ceilings",
    href: "/services/ceilings",
    navLabel: "T&G & Shiplap Ceilings",
    linkLabel: "Tongue-and-groove and shiplap ceilings",
    icon: "grid-3x3",
    homeCard:
      "Tongue-and-groove and shiplap ceilings indoors, and on covered porches and lanais.",
    h1: "Tongue-and-Groove & Shiplap Ceilings",
    metaTitle: "Tongue-and-Groove & Shiplap Ceilings in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Tongue-and-groove and shiplap ceilings for indoor rooms, covered porches, and lanais in Southwest Florida. Text the location and photos of the ceiling.",
    lede: "Tongue-and-groove and shiplap ceilings use boards to finish the overhead surface. We install them in indoor rooms and on covered porches and lanais throughout Southwest Florida.",
    scopeTitle: "Indoor rooms, covered porches, and lanais",
    scope: [
      "Tongue-and-groove boards interlock along the edge. Shiplap boards overlap with a narrow shadow line. Both can finish a ceiling instead of leaving it as a plain surface.",
      "The same ceiling treatments are installed indoors and outside, on covered porches and lanais. A covered structure is part of the scope. An open, uncovered roof is not described here.",
      "Photos of the ceiling, and a note about whether the space is an indoor room, a porch, or a lanai, are enough to start the estimate.",
    ],
    estimate: [
      "Your city",
      "Whether the ceiling is indoors, on a covered porch, or on a lanai",
      "Photos of the ceiling",
      "Tongue-and-groove or shiplap, if you already know which one",
    ],
    cardImage: ceilingImage,
    images: () => site.media.ceilings,
  },
  {
    id: "wood-beams-and-fireplaces",
    href: "/services/wood-beams-and-fireplaces",
    navLabel: "Wood Beams & Fireplaces",
    linkLabel: "Custom wood beams and fireplaces",
    icon: "columns",
    homeCard: "Custom wood beams and a custom fireplace, built for the room they sit in.",
    h1: "Custom Wood Beams & Fireplaces",
    metaTitle: "Custom Wood Beams & Fireplaces in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Custom wood beams and custom fireplaces for homes in Southwest Florida. Send photos of the ceiling or the fireplace wall and the city.",
    lede: "Custom wood beams and a custom fireplace are built for the room they occupy. A beam changes the ceiling. A fireplace wall changes the focal point. Both are finish carpentry, planned from the space you have.",
    scopeTitle: "Beams and the fireplace wall",
    scope: [
      "Custom wood beams are sized and placed for the ceiling they cross. Photos of the ceiling show the span and what is already up there.",
      "A custom fireplace is the finished surround and the wall around it. Photos of that wall, and a reference if you have one, show the direction.",
      "These can be part of a larger remodeling project. Crown molding can still be planned for the same rooms.",
    ],
    estimate: [
      "Your city",
      "Photos of the ceiling, for beams",
      "Photos of the fireplace wall, for a fireplace",
      "A visual reference, if you have one",
    ],
    cardImage: fireplaceAfterImage,
    images: () => site.media.fireplaces,
  },
  {
    id: "window-finishes",
    href: "/services/window-finishes",
    navLabel: "Window Finishes",
    linkLabel: "Window sills and wood valances",
    icon: "window",
    homeCard: "Window finishes, including window sills and custom wood valances.",
    h1: "Window Sills & Custom Wood Valances",
    metaTitle: "Window Sills & Custom Wood Valances in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Window finishes in Southwest Florida, including window sills and custom wood valances. Send photos of the windows and your city.",
    lede: "Window finishes complete the opening. That includes the window sill and a custom wood valance above the window, built to sit with the trim already in the room.",
    scopeTitle: "Sills and valances",
    scope: [
      "A window sill is the finished horizontal piece at the bottom of the window. A custom wood valance is the wood treatment across the top.",
      "Both are planned from the windows you have. Photos of the openings show the width and what the new pieces need to meet.",
      "If crown molding, casing, or paint is part of the same room, say so when you text. Each of those also has its own page.",
    ],
    estimate: [
      "Your city",
      "Photos of the windows",
      "Whether you want sills, valances, or both",
      "A style reference, if you have one",
    ],
    cardImage: windowImage,
    images: () => site.media.windows,
  },
  {
    id: "custom-closets",
    href: "/services/custom-closets",
    navLabel: "Custom Closets & Built-ins",
    linkLabel: "Custom closets and built-ins",
    icon: "door-closed",
    cardImage: closetImage,
    homeCard: "Custom closets, shelving, and built-in cabinets made for the room they go in.",
    h1: "Custom Closets & Built-ins",
    metaTitle: "Custom Closets & Built-ins in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Custom closets and built-ins in Southwest Florida, including shelving, rods, and cabinet walls. Send photos of the space and your city for an estimate.",
    lede: "Custom closets and built-ins are made for the room they go in. That includes reach-in and walk-in closets, plus built-in cabinets and shelving finished to sit with the trim already in the house.",
    scopeTitle: "Closets and built-in cabinetry",
    scope: [
      "A custom closet is built to the opening you have: shelves, hanging space, drawers, and cabinet faces, laid out for how you actually use the room.",
      "Built-ins cover the pieces that stay with the house. Bookcases, cabinet walls, and storage in a living room, office, or bedroom.",
      "When crown molding, baseboard, or paint is part of the same room, we plan the closet or built-in to meet that finish. Photos of the space are enough to start.",
    ],
    estimate: [
      "Your city",
      "Photos of the closet or the wall",
      "Reach-in, walk-in, or a built-in somewhere else in the house",
      "A style reference, if you have one",
    ],
    images: () => [closetImage],
  },
  {
    id: "painting",
    href: "/services/painting",
    navLabel: "Painting",
    linkLabel: "Interior and exterior painting",
    icon: "brush",
    cardImage: paintingImage,
    homeCard:
      "Interior and exterior painting for walls, ceilings, doors, trim, and cabinets. Available on its own.",
    h1: "Interior & Exterior Painting",
    metaTitle: "Interior & Exterior Painting in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Interior and exterior painting in Southwest Florida for walls, ceilings, doors, trim, and cabinets. Book the painting on its own, or with new trim. Text or call for an estimate.",
    lede: "We paint walls, ceilings, doors, trim, and cabinets, inside or outside. You can book the painting on its own. It does not have to come with a carpentry project.",
    scopeTitle: "What the painting covers",
    scope: [
      "Interior painting includes walls, ceilings, doors, trim, and cabinets. Exterior painting covers the outside surfaces you want refinished.",
      "Painting is its own service. A room that only needs paint can be estimated without crown molding, doors, or other carpentry.",
      "When paint follows new trim or a new ceiling, the two can be scheduled together. Say which surfaces you want painted and send photos of them.",
    ],
    estimate: [
      "Your city",
      "Interior, exterior, or both",
      "The surfaces: walls, ceilings, doors, trim, cabinets",
      "Photos of those surfaces",
    ],
    images: () => [paintingImage],
  },
];

export const requestServices = [
  ...services.map((service) => service.navLabel),
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Whole-Home Interior Renovations",
  "Wood Flooring",
  "Vinyl Flooring",
  "Laminate Flooring",
  "Tile",
  "Backsplash",
  "Wallpaper",
];

export type BeforeAfter = {
  id: string;
  title: string;
  before: MediaImage;
  after: MediaImage;
};

/** Pares reais do mesmo ambiente. Sem cidade e sem nota de obra inventada. */
export const beforeAfter: BeforeAfter[] = [
  {
    id: "fireplace-wall",
    title: "Fireplace wall",
    before: {
      src: "/work/pairs/fireplace-before.jpg",
      alt: "Fireplace wall with open shelves and a dark stone surround, before the new finish",
      width: 4096,
      height: 4096,
    },
    after: {
      src: "/work/pairs/fireplace-after.jpg",
      alt: "The same fireplace wall after shiplap, wood shelves, and a new fireplace surround",
      width: 4095,
      height: 4096,
    },
  },
  {
    id: "kitchen-island",
    title: "Kitchen island",
    before: {
      src: "/work/pairs/island-before.jpg",
      alt: "A plain white kitchen island before custom paneling",
      width: 1440,
      height: 1195,
    },
    after: {
      src: "/work/pairs/island-after.jpg",
      alt: "The same kitchen island after navy raised-panel cabinetry",
      width: 1440,
      height: 1197,
    },
  },
  {
    id: "wood-beams",
    title: "Wood beams",
    before: {
      src: "/work/pairs/beams-before.jpg",
      alt: "Living room with a plain tray ceiling, before the coffered wood beams",
      width: 3024,
      height: 4032,
    },
    after: {
      src: "/work/pairs/beams-after.jpg",
      alt: "The same living room after white coffered wood beams",
      width: 3024,
      height: 4032,
    },
  },
  {
    id: "slat-wall",
    title: "Slat wall",
    before: {
      src: "/work/pairs/slats-before.jpg",
      alt: "Closet wall with the doors still visible while the slat panels go up",
      width: 3024,
      height: 4032,
    },
    after: {
      src: "/work/pairs/slats-after.jpg",
      alt: "The same closet wall after the slat panels covered the doors",
      width: 3024,
      height: 4032,
    },
  },
  {
    id: "kitchen-accent",
    title: "Custom wall",
    before: {
      src: "/work/pairs/accent-before.jpg",
      alt: "Kitchen dining wall painted gray, before the panel grid",
      width: 4032,
      height: 3024,
    },
    after: {
      src: "/work/pairs/accent-after.jpg",
      alt: "The same kitchen wall after a board-and-batten grid",
      width: 4032,
      height: 3024,
    },
  },
  {
    id: "office-wall",
    title: "Geometric wall",
    before: {
      src: "/work/pairs/office-before.jpg",
      alt: "Office wall painted a plain warm gray, before the wood pattern",
      width: 3024,
      height: 4032,
    },
    after: {
      src: "/work/pairs/office-after.jpg",
      alt: "The same office wall after a dark geometric wood pattern",
      width: 4032,
      height: 3024,
    },
  },
];

export const recentWork: MediaImage[] = [
  {
    src: "/work/real/slat-wall.jpg",
    alt: "Finished light wood slat wall with a chair rail",
    caption: "Slat wall",
    width: 4032,
    height: 3024,
  },
  {
    src: "/work/real/porch-ceiling.jpg",
    alt: "Entry porch with a stained tongue-and-groove wood ceiling",
    caption: "Tongue and groove",
    width: 4032,
    height: 3024,
  },
  {
    src: "/work/real/stair-ceiling.jpg",
    alt: "Stair opening finished with a stained tongue-and-groove wood ceiling",
    caption: "Tongue and groove",
    width: 3024,
    height: 4032,
  },
  {
    src: "/work/real/dining-panels.jpg",
    alt: "Dining room with blue walls and white picture-frame molding",
    caption: "Custom wall",
    width: 4032,
    height: 3024,
  },
];

export const jobClips: { id: string; title: string; src: string }[] = [
  { id: "wood-beams", title: "Wood beams", src: "/video/Wood Beams 01.mp4" },
  { id: "slats", title: "Slat walls", src: "/video/Slats02.mp4" },
  { id: "custom-wall", title: "Custom wall", src: "/video/Custom wall 01.mp4" },
  { id: "tongue-groove", title: "Tongue and groove", src: "/video/forro de madeira 03.mp4" },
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
  {
    name: "Punta Gorda",
    text: "Punta Gorda is part of the Southwest Florida service area. It is not an office address. Text the city with photos of the rooms, ceiling, or exterior you want finished.",
  },
  {
    name: "Port Charlotte",
    text: "We take finish carpentry and painting work in Port Charlotte. Send the city, the type of work, and a few photos so the trip can be confirmed.",
  },
  {
    name: "Estero",
    text: "Estero homes are included in the same service area. Crown molding, the other finish carpentry, and painting can all be requested from there.",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  service: string;
  date: string;
  quote: string;
  stars?: 5;
};

/** Comentários copiados de Moura_Reviews, sem a nota agregada. */
export const testimonials: Testimonial[] = [
  {
    id: "wayne-t",
    name: "Wayne T.",
    service: "Crown molding",
    date: "Jul 20, 2024",
    stars: 5,
    quote:
      "I had crown molding installed throughout the majority of my home. Very professional job, with high attention to detail. Great communication and trustworthiness. I'm very pleased with the results. I highly recommend them.",
  },
  {
    id: "deirdre-c",
    name: "Deirdre c.",
    service: "Crown molding and custom island",
    date: "Jun 29, 2021",
    stars: 5,
    quote:
      "True artisans. Skillfully and efficiently installed crown moldings throughout my home + removed closet doors plus added craftsman detail to key doors and windows. But the highlight: they transformed a ‘builder-basic’ kitchen island into a custom showpiece!! They spent the extra time to ensure I was thrilled with all the details - and exceeded my expectations. Everything looks BEAUTIFUL!! Looking forward to having them back for future projects!!",
  },
  {
    id: "dane-w",
    name: "Dane W.",
    service: "Kitchen trim",
    date: "Apr 27, 2021",
    stars: 5,
    quote:
      "They did a great job for a fair price. Even got here and suggested some worthwhile changes to the original scope. Would definitely hire again! Did crown and under cabinet molding in the kitchen and flooring quarter round in all tiled areas.",
  },
  {
    id: "john-p",
    name: "John P.",
    service: "Kitchen crown molding",
    date: "Aug 6, 2021",
    stars: 5,
    quote:
      "Installation of Crown Molding in kitchen - not a huge job (<50LF) but many cuts and inner/outer angles. Quick response, came right out to measure and scope out the job, fast estimate, constant communication directly to/from the people doing the work. Guys showed up right on time and did really good work. Spent the right amount of time on the job, didn't slap it up in a rush or waste time. I've worked in Quality Assurance for 40 years so I'm very particular, got my approval. Painted the trim and cleaned up after, overall good work and the best part - the price was the lowest among three bids in the area without compromising materials or workmanship. Only down side is they are very busy and schedule jobs a few weeks out. Would recommend and use them again.",
  },
  {
    id: "kate-b",
    name: "Kate B.",
    service: "Trim work",
    date: "Feb 28, 2021",
    stars: 5,
    quote:
      "The Guys were great, very professional, very neat and the finished trim work was beautiful.",
  },
  {
    id: "eileen-l",
    name: "Eileen L.",
    service: "Beadboard and painting",
    date: "Oct 13, 2021",
    stars: 5,
    quote:
      "I had a simple project to come in and add some bead board and trim with hooks in my bathroom. It came out exactly the way I planned. They were on-time professional very efficient even with working in such a small space. They also painted it and finished everything off. You can tell that they are very meticulous at what they do. Going to hire them for another project to put Crown molding and Wainscoting throughout my condo when I don’t have renters there. Thanks again!!",
  },
  {
    id: "eric-e",
    name: "Eric E.",
    service: "Service",
    date: "Jul 30, 2024",
    stars: 5,
    quote:
      "WOW! I am thoroughly impressed with these guys. I wish I could have marked all of the above... These guys are punctual, professional, super nice and polite and very affordable. And the job looks amazing! I would hire them again in a heartbeat...",
  },
  {
    id: "christine-h",
    name: "Christine H.",
    service: "Scheduling",
    date: "Jun 9, 2021",
    stars: 5,
    quote: "They showed up when they said they would, did an excellent job and completed ahead of schedule.",
  },
  {
    id: "rick-m",
    name: "Rick M.",
    service: "Value",
    date: "Jul 28, 2021",
    stars: 5,
    quote: "Excellent work! On time and good value. I would recommend to others.",
  },
  {
    id: "jane-c",
    name: "Jane C.",
    service: "Recommendation",
    date: "Sep 25, 2021",
    stars: 5,
    quote: "Very good. Highly recommend. Will definitely call on them again.",
  },
  {
    id: "john-a",
    name: "John a.",
    service: "Professionalism",
    date: "Jul 17, 2024",
    stars: 5,
    quote: "Very professional",
  },
  {
    id: "debbie-williams",
    name: "Debbie Shrewsbery Williams",
    service: "Shiplap, crown, and painting",
    date: "Jul 9, 2021",
    quote:
      "We have had them out for several jobs now. They are prompt, knowledgeable, skilled, polite, fair priced, and just overall the best contractors! I would highly recommend!!! They have exceeded all our expectations!! I show them a picture of what I want and it looked even better than the pics!! They had pics and suggestions also which really helped!! We did use several of their ideas! They did three shiplap walls for us, crown moulding, baseboards, quarter round, decorative mounding around our bedroom, installed floating shelves, and painted!! I may have left something out but suffice it to say it was a LOT of work!! We simply LOVE them and would have them back in a heartbeat for another project!!!",
  },
  {
    id: "rosemary-abreu",
    name: "@rosemaryabreu",
    service: "Finished work",
    date: "Jul 9, 2021",
    quote: "Thanks for the amazing job!!!! Love it!!!!",
  },
  {
    id: "homeowner-2022",
    name: "Homeowner",
    service: "Finished work",
    date: "Sep 21, 2022",
    quote: "I just got home and it looks even prettier in person! Thank you so much!",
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
