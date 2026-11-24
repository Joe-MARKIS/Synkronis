import {isPlatformBrowser} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {computed, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {Meta, Title} from '@angular/platform-browser';
import {firstValueFrom} from 'rxjs';
import {
  CmsArticle,
  CmsProduct,
  CmsProject,
  CmsService,
  CmsTeamMember,
  GlobalFaqItem,
  HomepageConfig,
  Lang,
  PublicBootstrapResponse,
  SearchResponse,
  SiteSettings,
} from '../models/cms.models';

@Injectable({providedIn: 'root'})
export class CmsStore {
  private readonly http = inject(HttpClient);
  private readonly titleSvc = inject(Title);
  private readonly metaSvc = inject(Meta);
  private readonly platformId = inject(PLATFORM_ID);

  readonly loading = signal<boolean>(true);
  readonly error = signal<string | null>(null);

  readonly services = signal<CmsService[]>([]);
  readonly projects = signal<CmsProject[]>([]);
  readonly products = signal<CmsProduct[]>([]);
  readonly articles = signal<CmsArticle[]>([]);
  readonly team = signal<CmsTeamMember[]>([]);
  readonly settings = signal<SiteSettings | null>(null);
  readonly homepage = signal<HomepageConfig | null>(null);
  readonly faqs = signal<GlobalFaqItem[]>([]);

  readonly featuredProjects = computed(() =>
    this.projects().filter((p) => p.featured),
  );
  readonly featuredProducts = computed(() =>
    this.products().filter((p) => p.featured),
  );

  private loaded = false;

  async loadBootstrap(force = false): Promise<void> {
    if (this.loaded && !force) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      const data = await firstValueFrom(
        this.http.get<PublicBootstrapResponse>('/api/public/bootstrap'),
      );
      this.services.set(data.services || []);
      this.projects.set(data.projects || []);
      this.products.set(data.products || []);
      this.articles.set(data.articles || []);
      this.team.set(data.team || []);
      this.settings.set(data.settings || null);
      this.homepage.set(data.homepage || null);
      this.faqs.set(data.faqs || []);
      this.loaded = true;
    } catch (err) {
      console.error('Failed to load CMS bootstrap:', err);
      this.error.set('Unable to load content right now.');
    } finally {
      this.loading.set(false);
    }
  }

  async search(query: string, lang: Lang): Promise<SearchResponse> {
    return firstValueFrom(
      this.http.get<SearchResponse>('/api/public/search', {
        params: {q: query, lang},
      }),
    );
  }

  async submitInquiry(payload: {
    kind: 'contact' | 'project';
    name: string;
    email: string;
    phone?: string;
    company?: string;
    serviceType?: string;
    budget?: string;
    timeline?: string;
    message: string;
    language: Lang;
  }): Promise<{ok: boolean; id: number}> {
    return firstValueFrom(
      this.http.post<{ok: boolean; id: number}>('/api/public/inquiries', payload),
    );
  }

  async subscribeNewsletter(email: string, language: Lang): Promise<{ok: boolean}> {
    return firstValueFrom(
      this.http.post<{ok: boolean}>('/api/public/newsletter', {email, language}),
    );
  }

  trackPageView(
    path: string,
    language: Lang,
    entityType = 'page',
    entitySlug = '',
  ): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const referrer =
      typeof document !== 'undefined' && document.referrer
        ? document.referrer.slice(0, 120)
        : 'direct';
    this.http
      .post('/api/public/analytics/view', {
        path,
        language,
        entityType,
        entitySlug,
        referrer,
      })
      .subscribe({error: () => undefined});
  }

  setSeo(title: string, description: string): void {
    this.titleSvc.setTitle(title);
    this.metaSvc.updateTag({name: 'description', content: description});
    this.metaSvc.updateTag({property: 'og:title', content: title});
    this.metaSvc.updateTag({property: 'og:description', content: description});
  }
}
