// =============================================================================
// Site Configuration
// Edit ONLY this file to customize all content across the site.
// All animations, layouts, and styles are controlled by the components.
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "NEXUS | Electronic Music Experience",
  description: "NEXUS - The future of electronic music. Experience immersive soundscapes, cutting-edge visuals, and unforgettable live performances.",
  language: "en",
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "NEXUS",
  decodeText: "NEO_GENESIS",
  decodeChars: "01",
  subtitle: "The Future of Electronic Sound",
  ctaPrimary: "Explore Albums",
  ctaPrimaryTarget: "albums",
  ctaSecondary: "View Tour",
  ctaSecondaryTarget: "tour",
  cornerLabel: "LIVE EXPERIENCE",
  cornerDetail: "2026 World Tour",
  navItems: [
    { label: "Albums", sectionId: "albums", icon: "disc" },
    { label: "Gallery", sectionId: "gallery", icon: "play" },
    { label: "Tour", sectionId: "tour", icon: "calendar" },
    { label: "Contact", sectionId: "contact", icon: "music" },
  ],
};

// -- Album Cube Section -------------------------------------------------------
export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    { id: 1, title: "NEO-SYNTHESIS", subtitle: "AURORA FREQUENCY", image: "/album-1.jpg" },
    { id: 2, title: "NEON DREAMS", subtitle: "CYBER_LIZARD", image: "/album-2.jpg" },
    { id: 3, title: "CELESTIAL SIGNAL", subtitle: "NEO_WAVE", image: "/album-3.jpg" },
    { id: 4, title: "NEO-GENESIS", subtitle: "CYBERWAVE COLLECTIVE", image: "/album-6.jpg" },
  ],
  cubeTextures: [
    "/album-1.jpg",
    "/album-2.jpg",
    "/album-3.jpg",
    "/album-4.jpg",
    "/album-5.jpg",
    "/album-6.jpg",
  ],
  scrollHint: "Scroll to explore",
};

// -- Parallax Gallery Section -------------------------------------------------
export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  date: string;
}

export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "VISUAL EXPERIENCE",
  sectionTitle: "Immersive Moments",
  galleryLabel: "LIVE GALLERY",
  galleryTitle: "Tour Memories",
  marqueeTexts: [
    "ELECTRONIC REVOLUTION",
    "NEON DREAMS",
    "DIGITAL HARMONY",
    "FUTURE SOUND",
    "CYBERPUNK VIBES",
  ],
  endCtaText: "Join the Experience",
  parallaxImagesTop: [
    { id: 1, src: "/concert-1.jpg", alt: "Concert crowd with lasers" },
    { id: 2, src: "/concert-2.jpg", alt: "DJ on stage with LED screens" },
    { id: 3, src: "/concert-3.jpg", alt: "Massive stage with visuals" },
    { id: 4, src: "/concert-4.jpg", alt: "Crowd with glow sticks" },
    { id: 5, src: "/concert-5.jpg", alt: "DJ booth with neon lights" },
    { id: 6, src: "/concert-6.jpg", alt: "Outdoor festival stage" },
  ],
  parallaxImagesBottom: [
    { id: 7, src: "/concert-7.jpg", alt: "DJ view from behind" },
    { id: 8, src: "/concert-8.jpg", alt: "Nightclub with lasers" },
    { id: 9, src: "/concert-9.jpg", alt: "Festival main stage" },
    { id: 10, src: "/concert-10.jpg", alt: "DJ hands on mixer" },
    { id: 11, src: "/concert-11.jpg", alt: "Crowd from above" },
    { id: 12, src: "/concert-12.jpg", alt: "Futuristic stage design" },
  ],
  galleryImages: [
    { id: 1, src: "/concert-1.jpg", title: "Tokyo Nights", date: "2025.12.15" },
    { id: 2, src: "/concert-3.jpg", title: "Berlin Underground", date: "2025.11.22" },
    { id: 3, src: "/concert-6.jpg", title: "Miami Electric", date: "2025.10.08" },
    { id: 4, src: "/concert-9.jpg", title: "London Calling", date: "2025.09.14" },
    { id: 5, src: "/concert-7.jpg", title: "Amsterdam Rave", date: "2025.08.30" },
    { id: 6, src: "/concert-12.jpg", title: "Los Angeles Lights", date: "2025.07.18" },
  ],
};

// -- Tour Schedule Section ----------------------------------------------------
export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourStatusLabels {
  onSale: string;
  soldOut: string;
  comingSoon: string;
  default: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: TourStatusLabels;
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "WORLD TOUR 2026",
  sectionTitle: "Upcoming Shows",
  vinylImage: "/vinyl.png",
  buyButtonText: "Get Tickets",
  detailsButtonText: "Details",
  bottomNote: "More dates announced soon",
  bottomCtaText: "Subscribe for Updates",
  statusLabels: {
    onSale: "ON SALE",
    soldOut: "SOLD OUT",
    comingSoon: "COMING SOON",
    default: "TBA",
  },
  tourDates: [
    { id: 1, date: "2026.04.15", time: "20:00", city: "Tokyo", venue: "Zepp DiverCity", status: "on-sale", image: "/venue-1.jpg" },
    { id: 2, date: "2026.04.22", time: "21:00", city: "Seoul", venue: "Olympic Hall", status: "sold-out", image: "/venue-2.jpg" },
    { id: 3, date: "2026.05.03", time: "19:30", city: "Berlin", venue: "Tempodrom", status: "on-sale", image: "/venue-3.jpg" },
    { id: 4, date: "2026.05.12", time: "20:00", city: "London", venue: "O2 Academy Brixton", status: "coming-soon", image: "/venue-4.jpg" },
  ],
};

// -- Footer Section -----------------------------------------------------------
export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  artistLabel: string;
  artistName: string;
  artistSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/artist-portrait.jpg",
  portraitAlt: "NEXUS Artist Portrait",
  heroTitle: "JOIN THE REVOLUTION",
  heroSubtitle: "Experience the future of electronic music",
  artistLabel: "ARTIST",
  artistName: "NEXUS",
  artistSubtitle: "Electronic Music Collective",
  brandName: "NEXUS",
  brandDescription: "Pushing the boundaries of electronic music through immersive soundscapes, cutting-edge visuals, and unforgettable live experiences.",
  quickLinksTitle: "Quick Links",
  quickLinks: ["Home", "Albums", "Gallery", "Tour", "Contact"],
  contactTitle: "Contact",
  emailLabel: "Email",
  email: "booking@nexus-music.com",
  phoneLabel: "Management",
  phone: "+1 (555) 234-5678",
  addressLabel: "Label",
  address: "Cyberwave Records, Los Angeles",
  newsletterTitle: "Stay Connected",
  newsletterDescription: "Subscribe for exclusive content, early ticket access, and behind-the-scenes updates.",
  newsletterButtonText: "Subscribe",
  subscribeAlertMessage: "Welcome to the NEXUS community! Check your email for confirmation.",
  copyrightText: "© 2026 NEXUS. All rights reserved.",
  bottomLinks: ["Privacy Policy", "Terms of Service", "Cookies"],
  socialLinks: [
    { icon: "instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "twitter", label: "Twitter", href: "https://twitter.com" },
    { icon: "youtube", label: "YouTube", href: "https://youtube.com" },
    { icon: "music", label: "Spotify", href: "https://spotify.com" },
  ],
  galleryImages: [
    { id: 1, src: "/album-1.jpg" },
    { id: 2, src: "/album-2.jpg" },
    { id: 3, src: "/album-3.jpg" },
    { id: 4, src: "/album-4.jpg" },
    { id: 5, src: "/album-5.jpg" },
    { id: 6, src: "/album-6.jpg" },
  ],
};
