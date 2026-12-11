import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';
import {RevealDirective} from '../../../shared/directives/reveal.directive';
import {SpotlightDirective} from '../../../shared/directives/spotlight.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-products-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage, RevealDirective, SpotlightDirective],
  template: `
    <section class="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
      <div class="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#38BDF8]/12 blur-[130px]"></div>
      <div class="relative max-w-3xl space-y-4 animate-hero-rise">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.products}]" />
        <p class="text-xs font-medium tracking-wide text-[#38BDF8]">
          {{ i18n.dict().products.eyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
          {{ i18n.dict().products.heading }}
        </h1>
        <p class="text-base sm:text-lg text-white/70 leading-relaxed">
          {{ i18n.dict().products.subtitle }}
        </p>
      </div>

      <!-- Category Filter -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <h2 class="font-display text-2xl font-semibold text-white">
          {{ i18n.dict().products.allHeading }}
          <span class="font-mono-nums text-base text-[#A879FF]/80 ml-1.5">({{ filtered().length }})</span>
        </h2>
        <div class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
          @for (cat of categories(); track cat) {
            <button
              type="button"
              (click)="selectedCategory.set(cat)"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              [class.bg-white]="selectedCategory() === cat"
              [class.text-[#090A0F]]="selectedCategory() === cat"
              [class.text-white/65]="selectedCategory() !== cat"
            >
              {{ cat === 'All' ? (i18n.lang() === 'fr' ? 'Tous' : 'All Products') : cat }}
            </button>
          }
        </div>
      </div>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        @for (prod of filtered(); track prod.id; let idx = $index) {
          <article
            appReveal
            [revealDelay]="(idx % 2) * 80"
            appSpotlight
            spotlightColor="rgba(168, 121, 255, 0.16)"
            class="group surface-card-elevated rounded-2xl overflow-hidden flex flex-col hover:border-[#A879FF]/45"
          >
            <div class="aspect-[16/9] overflow-hidden">
              <app-media-image
                [src]="prod.coverImage"
                [alt]="prod.translations[i18n.lang()].title"
                imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
            </div>
            <div class="p-7 flex-1 flex flex-col justify-between gap-6">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-[#A879FF]/25 to-[#5C9DFF]/25 border border-white/15 flex items-center justify-center font-display font-bold text-xs text-white">
                      {{ prod.logoText }}
                    </span>
                    <span class="text-xs text-white/55">{{ prod.category }} · {{ prod.status }}</span>
                  </div>
                </div>
                <h3 class="font-display text-2xl font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                  {{ prod.translations[i18n.lang()].title || prod.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                </h3>
                <p class="text-sm text-white/75 font-medium">
                  {{ prod.translations[i18n.lang()].tagline || prod.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].tagline }}
                </p>
                <p class="text-sm text-white/60 leading-relaxed">
                  {{ prod.translations[i18n.lang()].shortDesc || prod.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
                </p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.08]">
                @if (prod.externalUrl) {
                  <a
                    [href]="prod.externalUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                  >
                    <span>{{ i18n.dict().products.visitProduct }}</span>
                    <mat-icon class="!text-[16px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
                  </a>
                } @else {
                  <span
                    class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                  >
                    <span>{{ i18n.dict().products.visitProduct }}</span>
                    <mat-icon class="!text-[16px] !w-4 !h-4">open_in_new</mat-icon>
                  </span>
                }
                <a
                  [routerLink]="i18n.link('/digital-products/' + prod.slug)"
                  class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                >
                  <span>{{ i18n.dict().products.viewOnPlatform }}</span>
                  <mat-icon class="!text-[16px] !w-4 !h-4">arrow_forward</mat-icon>
                </a>
              </div>
            </div>
          </article>
        }
      </div>

      <!-- Why Our Products -->
      <div class="surface-card rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-3">
          <p class="text-xs font-medium text-[#5C9DFF]">{{ i18n.dict().products.whyEyebrow }}</p>
          <h2 class="font-display text-2xl sm:text-3xl font-semibold text-white">
            {{ i18n.dict().products.whyHeading }}
          </h2>
          <p class="text-sm sm:text-base text-white/65 leading-relaxed">
            {{ i18n.dict().products.whyBody }}
          </p>
        </div>
        <div class="lg:col-span-5 flex lg:justify-end">
          <a
            [routerLink]="i18n.link('/contact')"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
          >
            <span>{{ i18n.dict().products.requestDemo }}</span>
            <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class ProductsPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  readonly selectedCategory = signal<string>('All');

  readonly published = computed(() =>
    this.store
      .products()
      .filter((p) => (this.i18n.lang() === 'fr' ? p.publishedFr : p.publishedEn)),
  );

  readonly categories = computed(() => {
    const set = new Set<string>(['All']);
    for (const p of this.published()) set.add(p.category);
    return Array.from(set);
  });

  readonly filtered = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.published();
    return this.published().filter((p) => p.category === cat);
  });

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().products.eyebrow} — Synkron IS`,
      this.i18n.dict().products.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/digital-products`, this.i18n.lang(), 'products');
  }
}
