import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  personal: {
    name: "Darshan Shetty",
    shortBrand: "DARSHAN.",
    role: "Cinematographer · Video Editor · Visual Storyteller",
    location: "Bengaluru, India",
    email: "Darshanshetty2005@gmail.com",
    phoneDisplay: "+91 74831 37431",
    whatsappNumber: "917483137431",
    instagramUrl: "https://instagram.com/",
    copyrightYear: 2026,
  },
  navigation: [
    { id: "work", label: "WORK", href: "#work" },
    { id: "about", label: "ABOUT", href: "#about" },
    { id: "contact", label: "CONTACT", href: "#contact" },
  ],
  preloader: {
    displayName: "DARSHAN SHETTY",
    subtitle: "CINEMATOGRAPHER · VIDEO EDITOR",
  },
  hero: {
    eyebrow: "DARSHAN SHETTY",
    displayWordmark: "Darshan Shetty",
    availabilityLabel: "Available for Work",
    taglineLines: ["Cinematographer &", "Video Editor based", "in Bengaluru"],
    headlineLines: ["FRAMES THAT SPEAK.", "STORIES THAT STAY."],
    roleLine: "Cinematographer · Video Editor · Visual Storyteller",
    description:
      "I'm Darshan Shetty — a cinematographer and video editor crafting compelling visuals through the lens and the edit.",
    primaryCta: {
      label: "See my works",
      href: "#work",
      icon: "arrow-down",
    },
    secondaryCta: {
      label: "LET'S COLLABORATE",
      href: "#contact",
      icon: "arrow-up-right",
    },
    bgImageSrc: "https://ik.imagekit.io/rayvok/darshan-herosectionimage.png",
    videoSrc: "/videos/hero/hero-reel.mp4",
    posterSrc: "https://ik.imagekit.io/rayvok/darshan-herosectionimage.png",
    scrollHint: "SCROLL TO EXPLORE",
  },
  selectedWorks: {
    sectionId: "work",
    eyebrow: "Projects",
    headline: "Selected Editing Work",
    description:
      "A showcase of visual styles and creative editing across long-form and short-form content.",
    projects: [
      {
        id: "healthcare-film",
        index: "01",
        title: "Healthcare Film",
        category: "Informative Video",
        ctaLabel: "WATCH FILM",
        videoSrc:
          "https://ik.imagekit.io/rayvok/shravanbro.mp4?updatedAt=1798363192867",
        posterSrc: "https://ik.imagekit.io/rayvok/image.png",
        aspectRatio: "9 / 14",
        tone: "clinical",
        timecode: "00:01:24:08",
        spec: "4K · 24FPS · REC.709",
        placeholderLabel: "HEALTHCARE FILM",
        placeholderSublabel: "Replace with healthcare film URL in src/data/portfolio.ts",
      },
      {
        id: "real-estate-film",
        index: "02",
        title: "Real Estate Film",
        category: "Property & Architectural Video",
        ctaLabel: "WATCH FILM",
        videoSrc:
          "https://ik.imagekit.io/rayvok/shravanbro.mp4?updatedAt=1798363192867",
        posterSrc: "https://ik.imagekit.io/rayvok/image.png",
        aspectRatio: "9 / 14",
        tone: "architectural",
        timecode: "00:02:06:15",
        spec: "4K · 24FPS · CINEMA GRADE",
        placeholderLabel: "REAL ESTATE FILM",
        placeholderSublabel: "Replace with real estate film URL in src/data/portfolio.ts",
      },
      {
        id: "airport-film",
        index: "03",
        title: "Airport Film",
        category: "Informative Video",
        ctaLabel: "WATCH FILM",
        videoSrc:
          "https://ik.imagekit.io/rayvok/shravanbro.mp4?updatedAt=1798363192867",
        posterSrc: "https://ik.imagekit.io/rayvok/image.png",
        aspectRatio: "9 / 14",
        tone: "aviation",
        timecode: "00:01:48:21",
        spec: "4K · 24FPS · ANAMORPHIC FEEL",
        placeholderLabel: "AIRPORT FILM",
        placeholderSublabel: "Replace with airport film URL in src/data/portfolio.ts",
      },
    ],
  },
  about: {
    sectionId: "about",
    eyebrow: "BEHIND THE LENS",
    headline: "Seeing beyond the frame.",
    paragraphs: [
      "I'm Darshan Shetty, a cinematographer and video editor with a passion for visual storytelling.",
      "From capturing the right frame to shaping the final edit, I bring together camera work, lighting, composition and post-production to create engaging visual experiences.",
      "For me, it's not just about recording what happens. It's about how a story is seen, felt and remembered.",
    ],
    portraitSrc: "https://ik.imagekit.io/rayvok/darshanwithgimble.jpeg",
    portraitAlt: "Darshan Shetty working behind the camera",
    portraitPlaceholderLabel: "DARSHAN SHETTY",
    portraitPlaceholderSublabel: "Portrait placeholder — /images/about/darshan-portrait.webp",
  },
  capabilities: {
    sectionId: "capabilities",
    eyebrow: "MY CRAFT",
    headline: "From the first frame to the final cut.",
    items: [
      {
        id: "cinematography",
        index: "01",
        title: "CINEMATOGRAPHY",
        description:
          "Capturing visuals with intention through camera operation, composition, lighting and movement.",
        meta: "LENS · LIGHT · MOVEMENT",
        tone: "cinematography",
      },
      {
        id: "video-editing",
        index: "02",
        title: "VIDEO EDITING",
        description:
          "Transforming raw footage into engaging stories through editing, pacing, sound design and color grading.",
        meta: "PACE · SOUND · COLOR",
        tone: "editing",
      },
      {
        id: "video-production",
        index: "03",
        title: "VIDEO PRODUCTION",
        description:
          "Creating visual content for brands, digital platforms, commercial projects and informative storytelling.",
        meta: "CONCEPT · SHOOT · DELIVERY",
        tone: "production",
      },
    ],
  },
  toolkit: {
    sectionId: "toolkit",
    eyebrow: "BEHIND THE CRAFT",
    headline: "The tools behind every frame.",
    groups: [
      {
        id: "camera-systems",
        label: "CAMERA SYSTEMS",
        index: "01",
        items: ["SONY FX3", "SONY A7 III", "SONY A7 IV", "SONY A7 V"],
      },
      {
        id: "post-production",
        label: "POST-PRODUCTION",
        index: "02",
        items: [
          "ADOBE PREMIERE PRO",
          "ADOBE AFTER EFFECTS",
          "COLOR GRADING",
          "SOUND EDITING",
        ],
      },
    ],
  },
  contact: {
    sectionId: "contact",
    eyebrow: "HAVE A STORY TO TELL?",
    headlineLines: ["LET'S MAKE IT", "VISUAL."],
    description:
      "Have a project, an idea or an opportunity? Let's connect and create something worth watching.",
    primaryCta: {
      label: "LET'S WORK TOGETHER",
      href: "mailto:Darshanshetty2005@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Darshan%20Shetty",
      icon: "arrow-up-right",
    },
    nameLabel: "NAME",
    emailLabel: "EMAIL",
    phoneLabel: "PHONE / WHATSAPP",
    locationLabel: "LOCATION",
    whatsappLabel: "WHATSAPP CHAT",
  },
  footer: {
    tagline: "Cinematographer · Video Editor · Visual Storyteller",
    closingLine: "Design and done by Nanda",
  },
};

export function getMailtoHref(subject?: string): string {
  const base = `mailto:${portfolio.personal.email}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(subject)}`;
}

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${portfolio.personal.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
