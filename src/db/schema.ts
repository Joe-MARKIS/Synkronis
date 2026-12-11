import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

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
  solutions: { title: string; description: string }[];
  capabilities: string[];
  methodology: { step: string; description: string }[];
  faqs: LocalizedFaq[];
  seoTitle: string;
  seoDescription: string;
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

export interface ProductTranslation {
  title: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  targetAudience: string[];
  howItWorks: { step: string; detail: string }[];
  pricingSummary: string;
  faqs: LocalizedFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
}

export interface TeamTranslation {
  role: string;
  bio: string;
}

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name').notNull().default('Administrator'),
  role: text('role').notNull().default('super_admin'),
  active: boolean('active').notNull().default(true),
  lastLoginAt: timestamp('last_login_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  icon: text('icon').notNull().default('code'),
  coverImage: text('cover_image').notNull(),
  technologies: jsonb('technologies').$type<string[]>().notNull().default([]),
  relatedProjectSlugs: jsonb('related_project_slugs').$type<string[]>().notNull().default([]),
  sortOrder: integer('sort_order').notNull().default(0),
  featured: boolean('featured').notNull().default(true),
  publishedEn: boolean('published_en').notNull().default(true),
  publishedFr: boolean('published_fr').notNull().default(true),
  translations: jsonb('translations')
    .$type<{ en: ServiceTranslation; fr: ServiceTranslation }>()
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  coverImage: text('cover_image').notNull(),
  gallery: jsonb('gallery').$type<string[]>().notNull().default([]),
  externalUrl: text('external_url').notNull().default(''),
  videoUrl: text('video_url').notNull().default(''),
  technologies: jsonb('technologies').$type<string[]>().notNull().default([]),
  period: text('period').notNull().default('2026'),
  status: text('status').notNull().default('Completed'),
  featured: boolean('featured').notNull().default(false),
  publishedEn: boolean('published_en').notNull().default(true),
  publishedFr: boolean('published_fr').notNull().default(true),
  translations: jsonb('translations')
    .$type<{ en: ProjectTranslation; fr: ProjectTranslation }>()
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  logoText: text('logo_text').notNull(),
  coverImage: text('cover_image').notNull(),
  screenshots: jsonb('screenshots').$type<string[]>().notNull().default([]),
  status: text('status').notNull().default('Available'),
  externalUrl: text('external_url').notNull().default(''),
  docsUrl: text('docs_url').notNull().default(''),
  featured: boolean('featured').notNull().default(true),
  publishedEn: boolean('published_en').notNull().default(true),
  publishedFr: boolean('published_fr').notNull().default(true),
  translations: jsonb('translations')
    .$type<{ en: ProductTranslation; fr: ProductTranslation }>()
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const articles = pgTable('articles', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').notNull(),
  coverImage: text('cover_image').notNull(),
  readTimeMinutes: integer('read_time_minutes').notNull().default(5),
  status: text('status').notNull().default('published'),
  publishedAt: timestamp('published_at').defaultNow().notNull(),
  publishedEn: boolean('published_en').notNull().default(true),
  publishedFr: boolean('published_fr').notNull().default(true),
  translations: jsonb('translations')
    .$type<{ en: ArticleTranslation; fr: ArticleTranslation }>()
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const teamMembers = pgTable('team_members', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  photoUrl: text('photo_url').notNull().default(''),
  linkedinUrl: text('linkedin_url').notNull().default(''),
  githubUrl: text('github_url').notNull().default(''),
  isPublic: boolean('is_public').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  translations: jsonb('translations')
    .$type<{ en: TeamTranslation; fr: TeamTranslation }>()
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  kind: text('kind').notNull().default('contact'),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull().default(''),
  company: text('company').notNull().default(''),
  serviceType: text('service_type').notNull().default(''),
  budget: text('budget').notNull().default(''),
  timeline: text('timeline').notNull().default(''),
  message: text('message').notNull(),
  language: text('language').notNull().default('en'),
  status: text('status').notNull().default('New'),
  internalNotes: text('internal_notes').notNull().default(''),
  assignedTo: text('assigned_to').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  language: text('language').notNull().default('en'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const mediaAssets = pgTable('media_assets', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  url: text('url').notNull(),
  folder: text('folder').notNull().default('general'),
  mimeType: text('mime_type').notNull().default('image/jpeg'),
  sizeLabel: text('size_label').notNull().default('120 KB'),
  altEn: text('alt_en').notNull().default(''),
  altFr: text('alt_fr').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteConfigs = pgTable('site_configs', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  data: jsonb('data').$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  actorEmail: text('actor_email').notNull(),
  actorUid: text('actor_uid').notNull(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: text('entity_id').notNull().default(''),
  details: text('details').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const pageViews = pgTable('page_views', {
  id: serial('id').primaryKey(),
  path: text('path').notNull(),
  language: text('language').notNull().default('en'),
  entityType: text('entity_type').notNull().default('page'),
  entitySlug: text('entity_slug').notNull().default(''),
  referrer: text('referrer').notNull().default('direct'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientReviews = pgTable('client_reviews', {
  id: serial('id').primaryKey(),
  clientName: text('client_name').notNull(),
  company: text('company').notNull().default(''),
  roleEn: text('role_en').notNull().default(''),
  roleFr: text('role_fr').notNull().default(''),
  projectOrService: text('project_or_service').notNull().default(''),
  rating: integer('rating').notNull().default(5),
  quoteEn: text('quote_en').notNull(),
  quoteFr: text('quote_fr').notNull(),
  avatarUrl: text('avatar_url').notNull().default(''),
  published: boolean('published').notNull().default(true),
  featured: boolean('featured').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
