import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';
import {RevealDirective} from '../../../shared/directives/reveal.directive';
import {SpotlightDirective} from '../../../shared/directives/spotlight.directive';

const CATEGORIES = [
  'All',
  'Websites',
  'Web Applications',
  'Mobile Applications',
  'Software & Systems',
  'UI/UX Design',
  'Other Projects',
];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-portfolio-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage, RevealDirective, SpotlightDirective],
  template: `
    <section class="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
      <div class="pointer-events-none absolute -top-24 left-0 w-96 h-96 rounded-full bg-[#5C9DFF]/10 blur-[130px]"></div>
      <div class="relative max-w-3xl space-y-4 animate-hero-rise">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.portfolio}]" />
        <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
          {{ i18n.dict().portfolio.eyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
          {{ i18n.dict().portfolio.heading }}
        </h1>
        <p class="text-base sm:text-lg text-white/70 leading-relaxed">
          {{ i18n.dict().portfolio.subtitle }}
        </p>
      </div>

      <!-- Featured Work -->
      @if (featured().length > 0 && selectedCategory() === 'All') {
        <div class="space-y-6">
          <h2 class="font-display text-2xl font-semibold text-white">
            {{ i18n.dict().portfolio.featuredHeading }}
            <span class="font-mono-nums text-base text-[#5C9DFF]/80 ml-1.5">({{ featured().length }})</span>
          </h2>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            @for (proj of featured(); track proj.id; let idx = $index) {
              <article
                appReveal
                [revealDelay]="(idx % 3) * 70"
                appSpotlight
                spotlightColor="rgba(92, 157, 255, 0.16)"
                class="group surface-card-elevated rounded-2xl overflow-hidden flex flex-col hover:border-[#5C9DFF]/45"
              >
                <div class="aspect-[4/3] overflow-hidden">
                  <app-media-image
                    [src]="proj.coverImage"
                    [alt]="proj.translations[i18n.lang()].title"
                    imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div class="space-y-2">
                    <p class="text-xs text-white/50">
                      {{ proj.category }} · <span class="font-mono-nums">{{ proj.period }}</span>
                    </p>
                    <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                      {{ proj.translations[i18n.lang()].title || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                    </h3>
                    <p class="text-sm text-white/65 leading-relaxed">
                      {{ proj.translations[i18n.lang()].shortDesc || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
                    </p>
                    <p class="text-xs font-mono-nums text-white/45 pt-1">
                      {{ proj.technologies.slice(0, 4).join(' · ') }}
                    </p>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.08]">
                    @if (proj.externalUrl) {
                      <a
                        [href]="proj.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
                      </a>
                    } @else {
                      <span
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </span>
                    }
                    <a
                      [routerLink]="i18n.link('/portfolio/' + proj.slug)"
                      class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                    >
                      <span>{{ i18n.dict().portfolio.viewOnPlatform }}</span>
                      <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                    </a>
                  </div>
                </div>
              </article>
            }
          </div>
        </div>
      }

      <!-- Category Filter Tabs -->
      <div class="space-y-8">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <h2 class="font-display text-2xl font-semibold text-white">
            {{ i18n.dict().portfolio.allHeading }}
            <span class="font-mono-nums text-base text-[#A879FF]/80 ml-1.5">({{ filtered().length }})</span>
          </h2>
          <div class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
            @for (cat of categories; track cat) {
              <button
                type="button"
                (click)="selectedCategory.set(cat)"
                class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                [class.bg-white]="selectedCategory() === cat"
                [class.text-[#090A0F]]="selectedCategory() === cat"
                [class.text-white/65]="selectedCategory() !== cat"
              >
                {{ cat === 'All' ? i18n.dict().portfolio.allFilter : cat }}
              </button>
            }
          </div>
        </div>

        @if (filtered().length === 0) {
          <p class="text-sm text-white/55 py-10 text-center">
            {{ i18n.dict().portfolio.empty }}
          </p>
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (proj of filtered(); track proj.id; let idx = $index) {
              <article
                appReveal
                [revealDelay]="(idx % 3) * 65"
                appSpotlight
                spotlightColor="rgba(168, 121, 255, 0.14)"
                class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-white/25"
              >
                <div class="aspect-[4/3] overflow-hidden">
                  <app-media-image
                    [src]="proj.coverImage"
                    [alt]="proj.translations[i18n.lang()].title"
                    imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div class="space-y-2">
                    <p class="text-xs text-white/50">
                      {{ proj.category }} · {{ proj.status }} · <span class="font-mono-nums">{{ proj.period }}</span>
                    </p>
                    <h3 class="font-display text-lg font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                      {{ proj.translations[i18n.lang()].title || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                    </h3>
                    <p class="text-sm text-white/60 leading-relaxed">
                      {{ proj.translations[i18n.lang()].shortDesc || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
                    </p>
                    <p class="text-xs font-mono-nums text-white/45 pt-1">
                      {{ proj.technologies.join(' · ') }}
                    </p>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.08]">
                    @if (proj.externalUrl) {
                      <a
                        [href]="proj.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
                      </a>
                    } @else {
                      <span
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </span>
                    }
                    <a
                      [routerLink]="i18n.link('/portfolio/' + proj.slug)"
                      class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                    >
                      <span>{{ i18n.dict().portfolio.viewOnPlatform }}</span>
                      <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                    </a>
                  </div>
                </div>
              </article>
            }
          </div>
        }
      </div>

      <!-- CTA -->
      <div class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="space-y-2">
          <h2 class="font-display text-2xl font-semibold text-white">
            {{ i18n.dict().portfolio.ctaTitle }}
          </h2>
          <p class="text-sm text-white/60">{{ i18n.dict().portfolio.ctaSub }}</p>
        </div>
        <a
          [routerLink]="i18n.link('/start-project')"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
        >
          <span>{{ i18n.dict().portfolio.ctaButton }}</span>
          <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
        </a>
      </div>
    </section>
  `,
})
export class PortfolioPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  readonly categories = CATEGORIES;
  readonly selectedCategory = signal<string>('All');

  readonly published = computed(() =>
    this.store
      .projects()
      .filter((p) => (this.i18n.lang() === 'fr' ? p.publishedFr : p.publishedEn)),
  );

  readonly featured = computed(() => this.published().filter((p) => p.featured));

  readonly filtered = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.published();
    return this.published().filter((p) => p.category === cat);
  });

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().portfolio.eyebrow} — Synkron IS`,
      this.i18n.dict().portfolio.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/portfolio`, this.i18n.lang(), 'portfolio');
  }
}
