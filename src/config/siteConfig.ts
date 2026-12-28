export const INSTAGRAM_URL = "https://www.instagram.com/kkinterior.space?evlk=ZHhjM2o2N2lrMDB6";

export const WHATSAPP_NUMBER = "917827796064";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello K.K Interiors, mujhe aapse interior design ke kaam ke baare mein discuss karna hai.";
export const PHONE_DISPLAY = "+91 78277 96064";
export const PHONE_E164 = "+917827796064";
export const EMAIL_ADDRESS = "kkinterior.space@gmail.com";
export const EMAIL_DEFAULT_SUBJECT = "Interior Design Inquiry";

export const siteConfig = {
  businessName: "K.K Interiors",
  subtitle: "Kamlesh Kumar Interiors",
  category: "Interior Design & End-to-End Execution",
  rating: "5.0",
  reviewCount: 2,
  address:
    "Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009",
  phoneNumber: PHONE_DISPLAY,
  phoneE164: PHONE_E164,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,
  emailAddress: EMAIL_ADDRESS,
  emailDefaultSubject: EMAIL_DEFAULT_SUBJECT,
  instagramUrl: INSTAGRAM_URL,
  businessHours: "Contact for timings",
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009")}`,
  googleReviewUrl: "",
  heroVideoUrl: "",
  heroScenes: [
    {
      title: "Living room",
      alt: "Warm contemporary living room with layered natural materials",
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Modular kitchen",
      alt: "Refined modern kitchen with clean cabinetry and warm finishes",
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Ceiling and lounge",
      alt: "Sculptural ceiling details over an elegant lounge space",
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Master bedroom",
      alt: "Quiet master bedroom in soft natural tones",
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=88",
    },
  ],
} as const;

export const serviceGroups = [
  "All (12)",
  "Rooms & Spaces",
  "Finishes & Details",
  "Decor & Selection",
] as const;

export const services = [
  {
    name: "Appliance selection",
    group: "Decor & Selection",
    description: "Choose appliances that fit your daily routine and kitchen plan.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    alt: "Thoughtfully planned modern kitchen with built-in appliances",
    icon: "appliance",
  },
  {
    name: "Bathroom design",
    group: "Rooms & Spaces",
    description: "Calm, practical bathrooms with carefully considered finishes.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=82",
    alt: "Elegant bathroom with stone finishes and warm lighting",
    icon: "bath",
  },
  {
    name: "Bedroom design",
    group: "Rooms & Spaces",
    description: "Restful bedrooms planned around comfort, storage, and light.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=82",
    alt: "Serene contemporary bedroom with soft layered textiles",
    icon: "bedroom",
  },
  {
    name: "Cabinetry and hardware design",
    group: "Finishes & Details",
    description: "Custom storage with well-matched profiles, fittings, and hardware.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
    alt: "Custom cabinetry with considered joinery and finish details",
    icon: "cabinetry",
  },
  {
    name: "Dining room design",
    group: "Rooms & Spaces",
    description: "Welcoming dining spaces made for everyday meals and gatherings.",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=82",
    alt: "Warmly lit dining space with a natural wood table",
    icon: "dining",
  },
  {
    name: "Door design",
    group: "Finishes & Details",
    description: "Distinctive doors and finishes that bring rooms together.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
    alt: "Beautifully detailed interior doorway and wall finish",
    icon: "door",
  },
  {
    name: "Home decor selection",
    group: "Decor & Selection",
    description: "Finishing touches selected to feel personal, balanced, and lasting.",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1000&q=82",
    alt: "Thoughtful home decor accents in a softly styled living room",
    icon: "decor",
  },
  {
    name: "Interior decorating",
    group: "Decor & Selection",
    description: "A considered mix of texture, furniture, art, and accessories.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82",
    alt: "Layered contemporary interior styling with natural textures",
    icon: "decorating",
  },
  {
    name: "Interior painting",
    group: "Finishes & Details",
    description: "Smooth, well-prepared paint finishes in a thoughtful palette.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
    alt: "Softly toned interior walls with clean finishing details",
    icon: "painting",
  },
  {
    name: "Kitchen design",
    group: "Rooms & Spaces",
    description: "Hard-working kitchens with an easy flow and warm character.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    alt: "Modern kitchen with clean lines and warm natural finishes",
    icon: "kitchen",
  },
  {
    name: "Lighting design",
    group: "Finishes & Details",
    description: "Layered lighting that brings depth, warmth, and everyday ease.",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=82",
    alt: "Warm ambient lighting across a carefully designed interior",
    icon: "lighting",
  },
  {
    name: "Living room design",
    group: "Rooms & Spaces",
    description: "A generous, comfortable living room shaped around how you live.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
    alt: "Elegant living room with understated furnishings and natural light",
    icon: "living",
  },
] as const;

export const inquiryServiceOptions = [
  ...services.map((service) => service.name),
  "Full Home Interior",
  "Wooden False Ceiling",
] as const;

export const propertyTypeOptions = [
  "1BHK",
  "2BHK",
  "3BHK",
  "Villa",
  "Office",
  "Single Room",
] as const;

export const portfolioCategories = [
  "All",
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Ceiling & Lighting",
  "Bathroom & Doors",
] as const;

export const portfolioItems = [
  {
    title: "Quietly layered living",
    category: "Living Room",
    alt: "Soft neutral living room with a curved sofa and textured finishes",
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "A kitchen made for gathering",
    category: "Kitchen",
    alt: "Modern kitchen with warm wood cabinetry and a sculptural island",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "A softer place to land",
    category: "Bedroom",
    alt: "Calm master bedroom with tactile linens and soft natural colors",
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "Light, layered overhead",
    category: "Ceiling & Lighting",
    alt: "Warmly illuminated lounge with considered ceiling details",
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "A restorative bathroom",
    category: "Bathroom & Doors",
    alt: "Refined bathroom with quiet stone surfaces and warm fixtures",
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "Natural tones, considered detail",
    category: "Living Room",
    alt: "Sunlit living space finished in warm wood and linen tones",
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "Gather around the table",
    category: "Kitchen",
    alt: "Open dining and kitchen space with warm natural materials",
    src: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "A detail that completes the room",
    category: "Ceiling & Lighting",
    alt: "Sculptural pendant lighting above a softly finished interior",
    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
] as const;

export const completedProjects = [
  {
    id: "project-1",
    title: "Walnut TV Unit & Backlit Display",
    category: "Living Room",
    description:
      "Custom wood-finish TV console paired with symmetrical warm LED display towers and a contrasting white drawer accent.",
    src: "/assets/aistudio/IMG-20261228-WA0008_1353570c.jpg",
    alt: "Custom walnut TV unit with backlit side display shelves and white drawer accent by K.K Interiors",
  },
  {
    id: "project-2",
    title: "Fluted Panel Wall & LED Lighting",
    category: "Wall Paneling & Entry",
    description:
      "Charcoal fluted louver wall with recessed vertical profile lights framing the warm wood kitchen doorway.",
    src: "/assets/aistudio/IMG-20261228-WA0002_3eee1ef6.jpg",
    alt: "Charcoal fluted wall paneling with recessed LED strip lights framing a wooden kitchen doorway by K.K Interiors",
  },
  {
    id: "project-3",
    title: "Marble Accent TV Wall & Louvers",
    category: "Living Room",
    description:
      "High-gloss marble cladding with brass inlays, fluted wood paneling, floating console, and concealed warm cove lighting.",
    src: "/assets/aistudio/IMG-20261228-WA0006_3c38f963.jpg",
    alt: "Marble-finish TV accent wall with vertical wood louvers, gold inlays, and floating console by K.K Interiors",
  },
  {
    id: "project-4",
    title: "Pastel Sage Master Bedroom",
    category: "Bedroom",
    description:
      "Arched wall mouldings, recessed linear LED ceiling design, bedside globe pendants, and tailored white wardrobe storage.",
    src: "/assets/aistudio/IMG-20261228-WA0010_f1155753.jpg",
    alt: "Pastel sage bedroom with arched wall mouldings, linear LED ceiling lights, and white wardrobe by K.K Interiors",
  },
  {
    id: "project-5",
    title: "Modular Kitchen & Wooden Partition",
    category: "Kitchen & Partition",
    description:
      "Sleek glossy L-shaped modular kitchen paired with a bespoke wooden divider featuring illuminated open display niches.",
    src: "/assets/aistudio/1798475850966_5633a2b4.png",
    alt: "Modern modular kitchen framed by a custom wooden partition with lit display boxes by K.K Interiors",
  },
  {
    id: "project-6",
    title: "Backlit Glass Modular Kitchen",
    category: "Kitchen",
    description:
      "Glossy blue upper cabinets with brass handles, warm backlit black-framed glass units, and integrated chimney storage.",
    src: "/assets/aistudio/1798476370212_d438ce98.png",
    alt: "Modular kitchen with glossy blue upper cabinets, brass handles, and backlit glass display cabinets by K.K Interiors",
  },
  {
    id: "project-7",
    title: "Compact Foyer Shoe Cabinet",
    category: "Cabinetry & Storage",
    description:
      "Space-saving entryway storage finished in warm wood veneer and crisp matte white shutters with an open daily-wear shelf.",
    src: "/assets/aistudio/1798476372671_f15adb36.png",
    alt: "Compact foyer shoe cabinet in warm wood finish and matte white doors by K.K Interiors",
  },
] as const;

export const reviewCards = [
  {
    id: "review-1",
    quote: "Excellent interior design service.",
    clientName: "Google Reviewer",
    projectType: "Interior Design · Greater Noida West & Ghaziabad",
    rating: 5,
  },
  {
    id: "review-2",
    quote: "Professional work, good quality materials and attention to every small detail.",
    clientName: "Google Reviewer",
    projectType: "Materials & Finishing · Greater Noida West & Ghaziabad",
    rating: 5,
  },
  {
    id: "review-3",
    quote: "Very professional team, premium finishing and beautiful designs.",
    clientName: "Google Reviewer",
    projectType: "Complete Interior Execution · Greater Noida West & Ghaziabad",
    rating: 5,
  },
] as const;

export const aboutModal = {
  brandName: "K.K Interiors",
  ownerName: "",
  location: "Ghaziabad",
  photo: "/assets/aistudio/IMG-20261228-WA0004_34545997.jpg",
  bio: "Custom home interiors and woodwork crafted with clean finishes and practical design in Ghaziabad.",
  projectsCompleted: "",
  featuredProjects: [
    {
      title: "Kitchen with Wooden Partition",
      src: "/assets/aistudio/1798475850966_5633a2b4.png",
      alt: "Modern modular kitchen with wooden partition by K.K Interiors",
    },
    {
      title: "Shoe Cabinet",
      src: "/assets/aistudio/1798476372671_f15adb36.png",
      alt: "Compact foyer shoe cabinet in wood and white finish by K.K Interiors",
    },
    {
      title: "Blue Cabinetry",
      src: "/assets/aistudio/1798476370212_d438ce98.png",
      alt: "Modular kitchen with glossy blue upper cabinets and brass handles by K.K Interiors",
    },
    {
      title: "Fluted Wall Paneling",
      src: "/assets/aistudio/IMG-20261228-WA0002_3eee1ef6.jpg",
      alt: "Fluted wall paneling with warm LED lighting framing a doorway by K.K Interiors",
    },
  ],
  contacts: {
    phone: "7827796064",
    whatsapp:
      "https://wa.me/917827796064?text=Hello%20K.K%20Interiors%2C%20I%20would%20like%20to%20discuss%20an%20interior%20project.",
    email: "kkinterior.space@gmail.com",
    instagram: INSTAGRAM_URL,
  },
} as const;

export function getPhoneHref(): string | null {
  const phone = siteConfig.phoneE164.trim().replace(/[^\d+]/g, "");
  return phone ? `tel:${phone}` : null;
}

export function getWhatsAppHref(
  message: string = siteConfig.whatsappDefaultMessage,
): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getEmailHref(
  subject: string = siteConfig.emailDefaultSubject,
  body?: string,
): string | null {
  const address = siteConfig.emailAddress.trim();
  if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return null;
  const queryParts = [`subject=${encodeURIComponent(subject)}`];
  if (body && body.trim().length > 0) {
    queryParts.push(`body=${encodeURIComponent(body)}`);
  }
  return `mailto:${address}?${queryParts.join("&")}`;
}

export function getInstagramHref(): string | null {
  try {
    const url = new URL(siteConfig.instagramUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function getInstagramHandle(): string | null {
  const href = getInstagramHref();
  if (!href) return null;
  try {
    const segment = new URL(href).pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
    return segment ? `@${segment}` : "Follow us on Instagram";
  } catch {
    return "Follow us on Instagram";
  }
}

export function getGoogleReviewHref(): string | null {
  try {
    const url = new URL(siteConfig.googleReviewUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
