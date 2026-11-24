import {ChangeDetectionStrategy, Component, computed, effect, inject} from '@angular/core';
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
  selector: 'app-product-detail-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage],
  template: `
    @if (product(); as prod) {
      @let t = prod.translations[i18n.lang()];
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        <!-- 01. Product Hero -->
        <header class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
            <app-breadcrumbs
              [items]="[
                {label: i18n.dict().nav.products, path: '/digital-products'},
                {label: t.title}
              ]"
            />
            <div class="flex items-center gap-3">
              <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-[#A879FF]/30 to-[#5C9DFF]/30 border border-white/15 flex items-center justify-center font-display font-bold text-sm text-white">
                {{ prod.logoText }}
              </span>
              <span class="text-xs text-white/55">{{ prod.category }} · {{ prod.status }}</span>
            </div>
            <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
              {{ t.title }}
            </h1>
            <p class="text-lg text-white/80 font-medium">{{ t.tagline }}</p>
            <p class="text-sm sm:text-base text-white/65 leading-relaxed">{{ t.shortDesc }}</p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              @if (prod.externalUrl) {
                <a
                  [href]="prod.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent"
                >
                  <span>{{ i18n.dict().products.visitProduct }}</span>
                  <mat-icon class="!text-[18px]">open_in_new</mat-icon>
                </a>
              }
              <a
                [routerLink]="i18n.link('/start-project')"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium btn-subtle-color"
              >
                <span>{{ i18n.dict().products.requestDemo }}</span>
                <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
              </a>
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[16/10] lg:h-full">
              <app-media-image [src]="prod.coverImage" [alt]="t.title" />
            </div>
          </div>
        </header>

        <!-- 02. Overview, 03. Problem, 04. Solution -->
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-12 border-t border-white/[0.08]">
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              {{ i18n.dict().products.overview }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.overview }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              {{ i18n.dict().products.problem }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.problem }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              {{ i18n.dict().products.solution }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.solution }}</p>
          </div>
        </section>

        <!-- 05. Key Features -->
        @if (t.features.length > 0) {
          <section class="space-y-8 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl sm:text-3xl font-semibold text-white">
              {{ i18n.dict().products.keyFeatures }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (feat of t.features; track feat.title) {
                <div class="surface-card rounded-2xl p-6 space-y-2">
                  <h3 class="font-display text-lg font-semibold text-[#A879FF]">{{ feat.title }}</h3>
                  <p class="text-sm text-white/65 leading-relaxed">{{ feat.description }}</p>
                </div>
              }
            </div>
          </section>
        }

        <!-- 06. Screenshots -->
        @if (prod.screenshots.length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.screenshots }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              @for (shot of prod.screenshots; track shot) {
                <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
                  <app-media-image [src]="shot" [alt]="t.title" />
                </div>
              }
            </div>
          </section>
        }

        <!-- 07. Who Is It For & 08. How It Works -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
          <div class="lg:col-span-5 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.whoIsItFor }}
            </h2>
            <ul class="space-y-3">
              @for (aud of t.targetAudience; track aud) {
                <li class="surface-card rounded-xl px-4 py-3 text-sm text-white/80">
                  {{ aud }}
                </li>
              }
            </ul>
          </div>
          <div class="lg:col-span-7 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.howItWorks }}
            </h2>
            <div class="space-y-4">
              @for (step of t.howItWorks; track step.step) {
                <div class="surface-card rounded-xl p-5 space-y-1.5">
                  <h3 class="font-display text-base font-semibold text-[#5C9DFF]">{{ step.step }}</h3>
                  <p class="text-sm text-white/65">{{ step.detail }}</p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- 09. Availability & 10. Pricing -->
        <section class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-white/[0.08]">
          <div class="surface-card rounded-2xl p-6 space-y-2">
            <h2 class="font-display text-xl font-semibold text-white">
              {{ i18n.dict().products.availability }}
            </h2>
            <p class="text-base font-medium text-[#5C9DFF]">{{ prod.status }}</p>
          </div>
          @if (t.pricingSummary) {
            <div class="surface-card rounded-2xl p-6 space-y-2">
              <h2 class="font-display text-xl font-semibold text-white">
                {{ i18n.dict().products.pricing }}
              </h2>
              <p class="text-sm text-white/70 leading-relaxed">{{ t.pricingSummary }}</p>
            </div>
          }
        </section>

        <!-- 11. FAQ -->
        @if (t.faqs.length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08] max-w-3xl">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.faq }}
            </h2>
            <div class="divide-y divide-white/10 border-y border-white/10">
              @for (item of t.faqs; track item.question) {
                <div class="py-4 space-y-2">
                  <h3 class="font-display text-base font-medium text-white">{{ item.question }}</h3>
                  <p class="text-sm text-white/65 leading-relaxed">{{ item.answer }}</p>
                </div>
              }
            </div>
          </section>
        }

        <!-- 12. Related Products -->
        @if (relatedProducts().length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.related }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (rel of relatedProducts(); track rel.id) {
                <article
                  class="group surface-card rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#A879FF]/40 transition-colors"
                >
                  <div class="flex items-center gap-4">
                    <span class="w-10 h-10 rounded-lg bg-white/[0.08] flex items-center justify-center font-display font-bold text-xs text-white shrink-0">
                      {{ rel.logoText }}
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs text-white/50">{{ rel.category }} · {{ rel.status }}</p>
                      <h3 class="font-display text-base font-semibold text-white group-hover:text-[#A879FF] truncate">
                        {{ rel.translations[i18n.lang()].title }}
                      </h3>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.08]">
                    @if (rel.externalUrl) {
                      <a
                        [href]="rel.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().products.visitProduct }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </a>
                    } @else {
                      <span
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().products.visitProduct }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </span>
                    }
                    <a
                      [routerLink]="i18n.link('/digital-products/' + rel.slug)"
                      class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                    >
                      <span>{{ i18n.dict().products.viewOnPlatform }}</span>
                      <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                    </a>
                  </div>
                </article>
              }
            </div>
          </section>
        }

        <!-- 13. CTA -->
        <section class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().products.ctaTitle }}
            </h2>
            <p class="text-sm text-white/60">{{ t.tagline }}</p>
          </div>
          <a
            [routerLink]="i18n.link('/start-project')"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
          >
            <span>{{ i18n.dict().products.ctaButton }}</span>
            <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
          </a>
        </section>
      </article>
    }
  `,
})
export class ProductDetailPage {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);

  readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') || '')), {
    initialValue: '',
  });

  readonly product = computed(() =>
    this.store.products().find((p) => p.slug === this.slug()),
  );

  readonly relatedProducts = computed(() => {
    const curr = this.product();
    if (!curr) return [];
    return this.store
      .products()
      .filter((p) => p.id !== curr.id)
      .slice(0, 2);
  });

  constructor() {
    effect(() => {
      const prod = this.product();
      const lang = this.i18n.lang();
      if (prod) {
        const t = prod.translations[lang];
        this.store.setSeo(t.seoTitle || t.title, t.seoDescription || t.shortDesc);
        this.store.trackPageView(
          `/${lang}/digital-products/${prod.slug}`,
          lang,
          'product',
          prod.slug,
        );
      }
    });
  }
}
