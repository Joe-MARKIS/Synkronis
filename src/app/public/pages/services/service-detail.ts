import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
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
  selector: 'app-service-detail-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage],
  template: `
    @if (service(); as svc) {
      @let t = svc.translations[i18n.lang()];
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        <!-- Hero -->
        <header class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
            <app-breadcrumbs
              [items]="[
                {label: i18n.dict().nav.services, path: '/services'},
                {label: t.title}
              ]"
            />
            <p class="text-xs font-medium text-[#A879FF]">{{ svc.category }}</p>
            <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
              {{ t.title }}
            </h1>
            <p class="text-lg text-white/70 leading-relaxed">{{ t.tagline }}</p>
            @if (!isPublishedInCurrentLang()) {
              <p class="text-xs text-[#5C9DFF]">{{ i18n.dict().common.languageUnavailable }}</p>
            }
            <div class="pt-2">
              <a
                [routerLink]="i18n.link('/start-project')"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent"
              >
                <span>{{ i18n.dict().services.ctaButton }}</span>
                <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
              </a>
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[16/10] lg:h-full">
              <app-media-image [src]="svc.coverImage" [alt]="t.title" />
            </div>
          </div>
        </header>

        <!-- What Is & Problems Solved -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
          <div class="lg:col-span-6 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.whatIs }}
            </h2>
            <p class="text-base text-white/70 leading-relaxed">{{ t.whatIs }}</p>
          </div>
          <div class="lg:col-span-6 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.problemsSolved }}
            </h2>
            <ul class="space-y-3">
              @for (prob of t.problemsSolved; track prob) {
                <li class="flex items-start gap-3 text-sm text-white/70">
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF] mt-0.5 shrink-0">check_circle</mat-icon>
                  <span>{{ prob }}</span>
                </li>
              }
            </ul>
          </div>
        </section>

        <!-- Our Solutions -->
        @if (t.solutions.length > 0) {
          <section class="space-y-8 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl sm:text-3xl font-semibold text-white">
              {{ i18n.dict().services.ourSolutions }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (sol of t.solutions; track sol.title) {
                <div class="surface-card rounded-2xl p-6 space-y-2.5">
                  <h3 class="font-display text-lg font-semibold text-white">{{ sol.title }}</h3>
                  <p class="text-sm text-white/65 leading-relaxed">{{ sol.description }}</p>
                </div>
              }
            </div>
          </section>
        }

        <!-- Key Capabilities & Methodology -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
          <div class="lg:col-span-5 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.capabilities }}
            </h2>
            <ul class="space-y-3">
              @for (cap of t.capabilities; track cap) {
                <li class="surface-card rounded-xl px-4 py-3 text-sm text-white/80">
                  {{ cap }}
                </li>
              }
            </ul>
          </div>
          <div class="lg:col-span-7 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.methodology }}
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              @for (m of t.methodology; track m.step) {
                <div class="surface-card rounded-xl p-5 space-y-2">
                  <h3 class="font-display text-base font-semibold text-[#5C9DFF]">{{ m.step }}</h3>
                  <p class="text-sm text-white/65 leading-relaxed">{{ m.description }}</p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- Technologies -->
        @if (svc.technologies.length > 0) {
          <section class="space-y-4 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.technologies }}
            </h2>
            <p class="text-base text-white/70 font-mono-nums">
              {{ svc.technologies.join(' · ') }}
            </p>
          </section>
        }

        <!-- Related Projects -->
        @if (relatedProjects().length > 0) {
          <section class="space-y-8 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.relatedProjects }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (proj of relatedProjects(); track proj.id) {
                <article
                  class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-white/25 transition-colors"
                >
                  <div class="flex flex-col sm:flex-row flex-1">
                    <div class="sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0">
                      <app-media-image
                        [src]="proj.coverImage"
                        [alt]="proj.translations[i18n.lang()].title"
                      />
                    </div>
                    <div class="p-5 space-y-2 flex-1">
                      <p class="text-xs text-white/50">{{ proj.category }}</p>
                      <h3 class="font-display text-lg font-semibold text-white group-hover:text-[#5C9DFF]">
                        {{ proj.translations[i18n.lang()].title }}
                      </h3>
                      <p class="text-xs text-white/60 leading-relaxed">
                        {{ proj.translations[i18n.lang()].shortDesc }}
                      </p>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-5 py-3.5 border-t border-white/[0.08]">
                    @if (proj.externalUrl) {
                      <a
                        [href]="proj.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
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
                </article>
              }
            </div>
          </section>
        }

        <!-- Service FAQs -->
        @if (t.faqs.length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08] max-w-3xl">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.faq }}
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

        <!-- Final CTA -->
        <section class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().services.ctaTitle }}
            </h2>
            <p class="text-sm text-white/60">{{ t.tagline }}</p>
          </div>
          <a
            [routerLink]="i18n.link('/start-project')"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
          >
            <span>{{ i18n.dict().services.ctaButton }}</span>
            <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
          </a>
        </section>
      </article>
    } @else if (!store.loading()) {
      <div class="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 class="font-display text-3xl font-semibold text-white">{{ i18n.dict().common.notFoundTitle }}</h1>
        <a [routerLink]="i18n.link('/services')" class="inline-block text-sm text-[#A879FF] hover:underline">
          {{ i18n.dict().home.viewAllServices }}
        </a>
      </div>
    }
  `,
})
export class ServiceDetailPage {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);

  readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') || '')), {
    initialValue: '',
  });

  readonly service = computed(() =>
    this.store.services().find((s) => s.slug === this.slug()),
  );

  readonly isPublishedInCurrentLang = computed(() => {
    const svc = this.service();
    if (!svc) return true;
    return this.i18n.lang() === 'fr' ? svc.publishedFr : svc.publishedEn;
  });

  readonly relatedProjects = computed(() => {
    const svc = this.service();
    if (!svc) return [];
    return this.store
      .projects()
      .filter((p) => svc.relatedProjectSlugs.includes(p.slug));
  });

  constructor() {
    effect(() => {
      const svc = this.service();
      const lang = this.i18n.lang();
      if (svc) {
        const t = svc.translations[lang];
        this.store.setSeo(t.seoTitle || t.title, t.seoDescription || t.summary);
        this.store.trackPageView(`/${lang}/services/${svc.slug}`, lang, 'service', svc.slug);
      }
    });
  }
}
