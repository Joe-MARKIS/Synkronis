export type Lang = 'en' | 'fr';

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface ServiceTranslation {
  title: string;
  tagline: string;
  summary: string;
  whatIs: string;
  problemsSolved: string[];
  solutions: {title: string; description: string}[];
  capabilities: string[];
  methodology: {step: string; description: string}[];
  faqs: LocalizedFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface CmsService {
  id: number;
  slug: string;
  category: string;
  icon: string;
  coverImage: string;
  technologies: string[];
  relatedProjectSlugs: string[];
  sortOrder: number;
  featured: boolean;
  publishedEn: boolean;
  publishedFr: boolean;
  translations: {en: ServiceTranslation; fr: ServiceTranslation};
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectTranslation {
  title: string;
  shortDesc: string;
  overview: string;
  objective: string;
  challenge: string;
  approach: string;
  solution: string;
  features: string[];
  results: string[];
  role: string;
  projectType: string;
  seoTitle: string;
  seoDescription: string;
}

export interface CmsProject {
  id: number;
  slug: string;
  category: string;
  coverImage: string;
  gallery: string[];
  externalUrl: string;
  videoUrl: string;
  technologies: string[];
  period: string;
  status: string;
  featured: boolean;
  publishedEn: boolean;
  publishedFr: boolean;
  translations: {en: ProjectTranslation; fr: ProjectTranslation};
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductTranslation {
  title: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  problem: string;
  solution: string;
  features: {title: string; description: string}[];
  targetAudience: string[];
  howItWorks: {step: string; detail: string}[];
  pricingSummary: string;
  faqs: LocalizedFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface CmsProduct {
  id: number;
  slug: string;
  category: string;
  logoText: string;
  coverImage: string;
  screenshots: string[];
  status: string;
  externalUrl: string;
  docsUrl: string;
  featured: boolean;
  publishedEn: boolean;
  publishedFr: boolean;
  translations: {en: ProductTranslation; fr: ProductTranslation};
  createdAt?: string;
  updatedAt?: string;
}

export interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
}

export interface CmsArticle {
  id: number;
  slug: string;
  category: string;
  authorName: string;
  authorRole: string;
  coverImage: string;
  readTimeMinutes: number;
  status: string;
  publishedAt: string;
  publishedEn: boolean;
  publishedFr: boolean;
  translations: {en: ArticleTranslation; fr: ArticleTranslation};
}

export interface CmsTeamMember {
  id: number;
  name: string;
  photoUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  isPublic: boolean;
  sortOrder: number;
  translations: {
    en: {role: string; bio: string};
    fr: {role: string; bio: string};
  };
}

export interface SiteSettings {
  siteName: string;
  shortBrand: string;
  contactEmail: string;
  phone: string;
  address?: string;
  whatsappNumber: string;
  whatsappEnabled: boolean;
  whatsappMessageEn: string;
  whatsappMessageFr: string;
  cookieBannerEnabled: boolean;
  socialLinks: {linkedin: string; github: string; x: string};
  seoDefaultsEn: {title: string; description: string};
  seoDefaultsFr: {title: string; description: string};
}

export interface PartnerItem {
  name: string;
  monogram: string;
  sectorEn: string;
  sectorFr: string;
  url?: string;
}

export interface HomepageConfig {
  hero: {
    image: string;
    en: {title: string; description: string; primaryCta: string; secondaryCta: string};
    fr: {title: string; description: string; primaryCta: string; secondaryCta: string};
  };
  intro: {
    en: {title: string; body: string; linkLabel: string};
    fr: {title: string; body: string; linkLabel: string};
  };
  partners?: {
    en: {title: string; subtitle: string; ctaLabel: string};
    fr: {title: string; subtitle: string; ctaLabel: string};
    items: PartnerItem[];
  };
  whyUs: {
    en: {title: string; items: {title: string; description: string}[]};
    fr: {title: string; items: {title: string; description: string}[]};
  };
  processSteps: {
    key: string;
    en: {title: string; detail: string};
    fr: {title: string; detail: string};
  }[];
  techStack: {category: string; items: string[]}[];
  cta: {
    en: {title: string; description: string; buttonLabel: string};
    fr: {title: string; description: string; buttonLabel: string};
  };
  sectionsOrder: {id: string; visible: boolean; order: number}[];
}

export interface GlobalFaqItem {
  id: string;
  category: string;
  en: {question: string; answer: string};
  fr: {question: string; answer: string};
}

export interface CmsClientReview {
  id: number;
  clientName: string;
  company: string;
  roleEn: string;
  roleFr: string;
  projectOrService: string;
  rating: number;
  quoteEn: string;
  quoteFr: string;
  avatarUrl: string;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicBootstrapResponse {
  services: CmsService[];
  projects: CmsProject[];
  products: CmsProduct[];
  articles: CmsArticle[];
  reviews: CmsClientReview[];
  settings: SiteSettings;
  homepage: HomepageConfig;
  faqs: GlobalFaqItem[];
}

export interface SearchResultGroup {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
}

export interface SearchResponse {
  services: SearchResultGroup[];
  projects: SearchResultGroup[];
  products: SearchResultGroup[];
  articles: SearchResultGroup[];
}

export interface CmsInquiry {
  id: number;
  kind: 'contact' | 'project';
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceType: string;
  budget: string;
  timeline: string;
  message: string;
  language: Lang;
  status: 'New' | 'Read' | 'In Progress' | 'Replied' | 'Closed' | 'Archived';
  internalNotes: string;
  assignedTo: string;
  createdAt: string;
}

export interface CmsMediaAsset {
  id: number;
  title: string;
  url: string;
  folder: string;
  mimeType: string;
  sizeLabel: string;
  altEn: string;
  altFr: string;
  usedIn?: string[];
  createdAt: string;
}

export interface AdminUserRecord {
  id: number;
  uid: string;
  email: string;
  name: string;
  role: 'super_admin' | 'administrator' | 'editor' | 'translator';
  active: boolean;
  lastLoginAt: string;
  createdAt: string;
}

export interface AuditLogEntry {
  id: number;
  actorEmail: string;
  actorUid: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  createdAt: string;
}

export interface AnalyticsOverview {
  totalViews: number;
  totalInquiries: number;
  conversionRate: number;
  languages: {language: string; views: number}[];
  topPages: {path: string; views: number}[];
  topEntities: {entityType: string; entitySlug: string; views: number}[];
}
