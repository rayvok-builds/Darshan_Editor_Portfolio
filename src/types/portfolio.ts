export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
  external?: boolean;
  icon?: "arrow-down" | "arrow-up-right";
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  ctaLabel: string;
  videoSrc: string;
  posterSrc: string;
  aspectRatio: string;
  tone: "clinical" | "architectural" | "aviation";
  timecode: string;
  spec: string;
  placeholderLabel: string;
  placeholderSublabel: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  meta: string;
  tone: "cinematography" | "editing" | "production";
}

export interface ToolkitGroup {
  id: string;
  label: string;
  index: string;
  items: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    shortBrand: string;
    role: string;
    location: string;
    email: string;
    phoneDisplay: string;
    whatsappNumber: string;
    instagramUrl: string;
    copyrightYear: number;
  };
  navigation: NavItem[];
  preloader: {
    displayName: string;
    subtitle: string;
  };
  hero: {
    eyebrow: string;
    displayWordmark: string;
    availabilityLabel: string;
    taglineLines: string[];
    headlineLines: string[];
    roleLine: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    bgImageSrc: string;
    videoSrc: string;
    posterSrc: string;
    scrollHint: string;
  };
  selectedWorks: {
    sectionId: string;
    eyebrow: string;
    headline: string;
    description: string;
    projects: ProjectItem[];
  };
  about: {
    sectionId: string;
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    portraitSrc: string;
    portraitAlt: string;
    portraitPlaceholderLabel: string;
    portraitPlaceholderSublabel: string;
  };
  capabilities: {
    sectionId: string;
    eyebrow: string;
    headline: string;
    items: CapabilityItem[];
  };
  toolkit: {
    sectionId: string;
    eyebrow: string;
    headline: string;
    groups: ToolkitGroup[];
  };
  contact: {
    sectionId: string;
    eyebrow: string;
    headlineLines: string[];
    description: string;
    primaryCta: CtaLink;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    nameLabel: string;
    whatsappLabel: string;
  };
  footer: {
    tagline: string;
    closingLine: string;
  };
}
