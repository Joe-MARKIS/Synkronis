import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-article-detail-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage],
  template: `
    @if (article(); as art) {
      @let t = art.translations[i18n.lang()];
      <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div class="space-y-5">
          <app-breadcrumbs
            [items]="[
              {label: i18n.dict().nav.insights, path: '/insights'},
              {label: t.title}
            ]"
          />
          <p class="text-xs text-white/55">
            {{ art.category }} · <span class="font-mono-nums">{{ art.readTimeMinutes }}</span> {{ i18n.dict().insights.minRead }} · {{ art.authorName }}
          </p>
          <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
            {{ t.title }}
          </h1>
          <p class="text-lg text-white/70 leading-relaxed">{{ t.excerpt }}</p>

          <div class="flex items-center justify-between pt-2">
            <a
              [routerLink]="i18n.link('/insights')"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white"
            >
              <mat-icon class="!text-[16px]">arrow_back</mat-icon>
              <span>{{ i18n.dict().insights.backToInsights }}</span>
            </a>
            <button
              type="button"
              (click)="copyShare()"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-white/75 border border-white/15 hover:bg-white/[0.06] cursor-pointer"
            >
              <mat-icon class="!text-[16px]">{{ copied() ? 'check' : 'share' }}</mat-icon>
              <span>{{ copied() ? i18n.dict().portfolio.copied : i18n.dict().insights.shareArticle }}</span>
            </button>
          </div>
        </div>

        <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[16/9]">
          <app-media-image [src]="art.coverImage" [alt]="t.title" />
        </div>

        <div class="space-y-6 text-base sm:text-lg text-white/80 leading-relaxed">
          @for (para of paragraphs(); track $index) {
            <p>{{ para }}</p>
          }
        </div>

        @if (related().length > 0) {
          <section class="pt-12 border-t border-white/[0.08] space-y-6">
            <h2 class="font-display text-xl font-semibold text-white">
              {{ i18n.dict().insights.relatedArticles }}
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              @for (rel of related(); track rel.id) {
                <a
                  [routerLink]="i18n.link('/insights/' + rel.slug)"
                  class="surface-card rounded-xl p-5 space-y-2 hover:border-white/25 transition-colors"
                >
                  <p class="text-xs text-white/50">{{ rel.category }}</p>
                  <h3 class="font-display text-base font-semibold text-white">
                    {{ rel.translations[i18n.lang()].title }}
                  </h3>
                </a>
              }
            </div>
          </section>
        }
      </article>
    }
  `,
})
export class ArticleDetailPage {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);

  readonly copied = signal(false);

  readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') || '')), {
    initialValue: '',
  });

  readonly article = computed(() =>
    this.store.articles().find((a) => a.slug === this.slug()),
  );

  readonly paragraphs = computed(() => {
    const art = this.article();
    if (!art) return [];
    return art.translations[this.i18n.lang()].content
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);
  });

  readonly related = computed(() => {
    const curr = this.article();
    if (!curr) return [];
    return this.store
      .articles()
      .filter((a) => a.id !== curr.id)
      .slice(0, 2);
  });

  constructor() {
    effect(() => {
      const art = this.article();
      const lang = this.i18n.lang();
      if (art) {
        const t = art.translations[lang];
        this.store.setSeo(t.seoTitle || t.title, t.seoDescription || t.excerpt);
        this.store.trackPageView(`/${lang}/insights/${art.slug}`, lang, 'article', art.slug);
      }
    });
  }

  async copyShare(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // ignore
    }
  }
}
