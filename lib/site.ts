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
 * Fotos em public/work vêm da pasta Moura_Website (galeria 01 e o
 * antes da lareira). Miniaturas de 150px ficam de fora. O catálogo
 * de portfólio indica Crown Molding 01 na homepage.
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
  src: "/work/crown-tray-hero.jpg",
  alt: "Living room with crown molding wrapping a tray ceiling",
  width: 1440,
  height: 1800,
  objectPosition: "center 18%",
};

const crownRoomImage: MediaImage = {
  src: "/work/crown-tray-room.jpg",
  alt: "Living room with crown molding wrapping a tray ceiling",
  width: 1440,
  height: 1800,
  caption: "Crown molding follows the tray ceiling around the room.",
};

const crownDetailImage: MediaImage = {
  src: "/work/crown-tray-corner.jpg",
  alt: "Crown molding turning the corner of a tray ceiling above a dining table",
  width: 1440,
  height: 1800,
  caption: "The same crown, where the tray ceiling turns the corner.",
};

const doorImage: MediaImage = {
  src: "/work/entry-doors.jpg",
  alt: "Entry hall with interior doors, casing, and beadboard wainscoting",
  width: 1440,
  height: 1440,
  caption: "Interior doors and casing in an entry finished with beadboard.",
};

const trimImage: MediaImage = {
  src: "/work/baseboard-arch.jpg",
  alt: "White baseboard along columns and an arched opening",
  width: 1440,
  height: 1800,
  caption: "Baseboard running along the columns and through the arch.",
};

const wainscotImage: MediaImage = {
  src: "/work/wainscot-detail.jpg",
  alt: "Close view of white beadboard wainscoting and chair rail",
  width: 1440,
  height: 1440,
  caption: "Beadboard and chair rail along the entry.",
};

const accentImage: MediaImage = {
  src: "/work/media-wall.jpg",
  alt: "Navy paneled media wall with a television",
  width: 1440,
  height: 1080,
  caption: "A paneled media wall.",
};

const accentGridImage: MediaImage = {
  src: "/work/accent-grid.jpg",
  alt: "Gray grid molding covering a bedroom wall",
  width: 1440,
  height: 1080,
  caption: "Grid molding across one wall.",
};

const hallwayImage: MediaImage = {
  src: "/work/hallway-panels.jpg",
  alt: "Hallway with raised panel molding, crown, and baseboard",
  width: 1440,
  height: 1800,
  caption: "Panel molding, crown, and baseboard in one hallway.",
};

const woodPlanksImage: MediaImage = {
  src: "/work/wood-planks.jpg",
  alt: "Dark wood planks set into a covered ceiling opening",
  width: 1440,
  height: 1080,
  caption: "Wood planks in a covered opening.",
};

const ceilingImage: MediaImage = {
  src: "/work/ceiling-porch.jpg",
  alt: "Tongue-and-groove wood ceiling on a covered porch",
  width: 1440,
  height: 1082,
  caption: "Tongue-and-groove boards on a covered porch.",
};

const fireplaceAfterImage: MediaImage = {
  src: "/work/fireplace-after.jpg",
  alt: "Finished shiplap fireplace wall with wood shelves and arched niches",
  width: 4095,
  height: 4096,
  caption: "The fireplace wall after shiplap, shelves, and new trim.",
};

const fireplaceBeforeImage: MediaImage = {
  src: "/work/fireplace-before.jpg",
  alt: "Fireplace wall before the shiplap and wood shelf rebuild",
  width: 4096,
  height: 4096,
  caption: "The same fireplace wall before the rebuild.",
};

const windowImage: MediaImage = {
  src: "/work/window-trim.jpg",
  alt: "White window casing and sill beside painted wainscoting",
  width: 1440,
  height: 1800,
  caption: "Window casing and sill next to the wall finish.",
};

const islandImage: MediaImage = {
  src: "/work/kitchen-island.jpg",
  alt: "Navy paneled kitchen island with a light stone top",
  width: 1440,
  height: 1197,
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
    "Moura Construction Group is a finish carpentry and painting company in Southwest Florida. Crown molding is the specialty. The same team also installs interior doors, baseboards, trim, accent walls, tongue-and-groove and shiplap ceilings, custom wood beams, custom fireplaces, and window finishes, and takes remodeling projects. Interior and exterior painting can be hired on its own.",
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
    fireplaces: [fireplaceAfterImage, fireplaceBeforeImage],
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
    city: "Naples",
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
    city: "Naples",
    width: crownDetailImage.width,
    height: crownDetailImage.height,
  },
  {
    id: "fireplace-after",
    title: "Fireplace Wall, Finished",
    category: "fireplaces",
    image: fireplaceAfterImage.src,
    alt: fireplaceAfterImage.alt,
    caption: fireplaceAfterImage.caption ?? "",
    city: "Sanibel",
    width: fireplaceAfterImage.width,
    height: fireplaceAfterImage.height,
  },
  {
    id: "fireplace-before",
    title: "Fireplace Wall, Before",
    category: "fireplaces",
    image: fireplaceBeforeImage.src,
    alt: fireplaceBeforeImage.alt,
    caption: fireplaceBeforeImage.caption ?? "",
    city: "Sanibel",
    width: fireplaceBeforeImage.width,
    height: fireplaceBeforeImage.height,
  },
  {
    id: "media-wall",
    title: "Paneled Media Wall",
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
    title: "Entry Doors and Beadboard",
    category: "interior-doors",
    image: doorImage.src,
    alt: doorImage.alt,
    caption: doorImage.caption ?? "",
    width: doorImage.width,
    height: doorImage.height,
  },
  {
    id: "wainscot-detail",
    title: "Beadboard Wainscoting",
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
    id: "painting",
    href: "/services/painting",
    navLabel: "Painting",
    linkLabel: "Interior and exterior painting",
    icon: "brush",
    homeCard:
      "Interior and exterior painting for walls, ceilings, doors, trim, and cabinets. Available on its own.",
    h1: "Interior & Exterior Painting",
    metaTitle: "Interior & Exterior Painting in Southwest Florida | Moura Construction Group",
    metaDescription:
      "Interior and exterior painting in Southwest Florida for walls, ceilings, doors, trim, and cabinets. Painting can be hired on its own. Text or call for an estimate.",
    lede: "Interior and exterior painting covers walls, ceilings, doors, trim, and cabinets. You can hire the painting by itself. It does not have to be attached to a carpentry project.",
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
    images: () => [],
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
