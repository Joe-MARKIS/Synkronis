import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {MediaImage} from '../../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home-page',
  imports: [RouterLink, MatIconModule, MediaImage],
  template: `
    @if (store.loading() && !hp()) {
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">
        <div class="h-12 w-2/3 rounded-xl bg-white/[0.05]"></div>
        <div class="h-6 w-1/2 rounded-lg bg-white/[0.04]"></div>
        <div class="h-96 w-full rounded-2xl bg-white/[0.04]"></div>
      </div>
    } @else {
      @for (sec of visibleSections(); track sec.id; let sIdx = $index) {
        @switch (sec.id) {
          @case ('hero') {
            <section [class]="'relative overflow-hidden border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="absolute inset-0 z-0 pointer-events-none">
                <app-media-image
                  [src]="hp()?.hero?.image || '/src/assets/images/hero_synkron_architecture_1795465447035.jpg'"
                  alt="Synkron Informatics Services Architecture"
                  imgClass="w-full h-full object-cover opacity-25 scale-[1.02]"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-r from-[#06070D]/95 via-[#06070D]/80 to-[#06070D]/60"
                ></div>
                <div
                  class="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-transparent to-[#06070D]/50"
                ></div>
              </div>

              <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                  <div class="lg:col-span-6 flex flex-col justify-center space-y-7">
                    <h1
                      class="font-display font-semibold tracking-tight text-white headline-balance leading-[1.08]"
                      style="font-size: clamp(2.25rem, 4.2vw, 3.75rem);"
                    >
                      {{ hp()?.hero?.[i18n.lang()]?.title || 'We Build Digital Solutions That Move You Forward.' }}
                    </h1>
                    <p class="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                      {{ hp()?.hero?.[i18n.lang()]?.description }}
                    </p>
                    <div class="flex flex-wrap items-center gap-4 pt-1">
                      <a
                        [routerLink]="i18n.link('/start-project')"
                        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
                      >
                        <span>{{ hp()?.hero?.[i18n.lang()]?.primaryCta }}</span>
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
                      </a>
                      <a
                        [routerLink]="i18n.link('/services')"
                        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ hp()?.hero?.[i18n.lang()]?.secondaryCta }}</span>
                      </a>
                    </div>
                    <div class="pt-4 flex items-center gap-2 text-xs text-white/55">
                      <mat-icon class="!text-[16px] !w-4 !h-4 text-[#A879FF]">south</mat-icon>
                      <span>{{ i18n.dict().home.scrollCue }}</span>
                    </div>
                  </div>

                  <div class="lg:col-span-6 flex items-center">
                    <div class="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 w-full">
                      <div class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#A879FF]/25">
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ yearsOfExistence() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#A879FF]">
                          {{ i18n.dict().home.statYearsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/60">
                          {{ i18n.dict().home.statYearsSub }}
                        </p>
                      </div>

                      <div class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#5C9DFF]/25">
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ projectsCompleted() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#5C9DFF]">
                          {{ i18n.dict().home.statProjectsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/60">
                          {{ i18n.dict().home.statProjectsSub }}
                        </p>
                      </div>

                      <div class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#A879FF]/25">
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ productCount() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#A879FF]">
                          {{ i18n.dict().home.statProductsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/60">
                          {{ i18n.dict().home.statProductsSub }}
                        </p>
                      </div>

                      <div class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#5C9DFF]/25">
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          99.9%
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#5C9DFF]">
                          {{ i18n.dict().home.statUptimeLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/60">
                          {{ i18n.dict().home.statUptimeSub }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          }

            @case ('intro') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div class="lg:col-span-5 space-y-3">
                      <div class="accent-rule"></div>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
                        {{ hp()?.intro?.[i18n.lang()]?.title }}
                      </h2>
                    </div>
                    <div class="lg:col-span-7 space-y-6">
                      <p class="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                        {{ hp()?.intro?.[i18n.lang()]?.body }}
                      </p>
                      <a
                        [routerLink]="i18n.link('/about')"
                        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-subtle-color"
                      >
                        <span>{{ hp()?.intro?.[i18n.lang()]?.linkLabel }}</span>
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF]">arrow_forward</mat-icon>
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            }

            @case ('services') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                        {{ i18n.dict().home.servicesEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.servicesHeading }}
                      </h2>
                      <p class="text-sm sm:text-base text-white/60 max-w-xl">
                        {{ i18n.dict().home.servicesSub }}
                      </p>
                    </div>
                    <a
                      [routerLink]="i18n.link('/services')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.viewAllServices }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    @for (svc of visibleServices(); track svc.id; let idx = $index) {
                      <a
                        [routerLink]="i18n.link('/services/' + svc.slug)"
                        class="group surface-card rounded-2xl p-7 flex flex-col justify-between gap-6 hover:border-[#A879FF]/40 hover:bg-[#161722] transition-all duration-150"
                      >
                        <div class="space-y-4">
                          <div class="flex items-center justify-between text-white/45">
                            <span class="font-mono-nums text-xs text-[#A879FF]/80">0{{ idx + 1 }}</span>
                            <span class="w-9 h-9 rounded-lg bg-[#5C9DFF]/10 border border-[#5C9DFF]/20 flex items-center justify-center">
                              <mat-icon class="text-[#5C9DFF] !text-[20px]">{{ svc.icon }}</mat-icon>
                            </span>
                          </div>
                          <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                            {{ svc.translations[i18n.lang()].title }}
                          </h3>
                          <p class="text-sm text-white/60 leading-relaxed">
                            {{ svc.translations[i18n.lang()].summary }}
                          </p>
                        </div>
                        <div class="flex items-center gap-1.5 text-xs font-medium text-[#5C9DFF]/90 group-hover:text-white transition-colors">
                          <span>{{ i18n.dict().services.learnMore }}</span>
                          <mat-icon class="!text-[16px] !w-4 !h-4">arrow_forward</mat-icon>
                        </div>
                      </a>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('portfolio') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                        {{ i18n.dict().home.portfolioEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.portfolioHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/portfolio')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.viewAllProjects }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    @for (proj of featuredProjects(); track proj.id) {
                      <article
                        class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-white/25 transition-all duration-150"
                      >
                        <div class="aspect-[4/3] overflow-hidden">
                          <app-media-image
                            [src]="proj.coverImage"
                            [alt]="proj.translations[i18n.lang()].title"
                            imgClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                        <div class="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div class="space-y-2">
                            <p class="text-xs text-white/50">
                              {{ proj.category }} · <span class="font-mono-nums">{{ proj.period }}</span> · {{ proj.status }}
                            </p>
                            <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                              {{ proj.translations[i18n.lang()].title }}
                            </h3>
                            <p class="text-sm text-white/60 leading-relaxed">
                              {{ proj.translations[i18n.lang()].shortDesc }}
                            </p>
                            <p class="text-xs text-white/45 font-mono-nums pt-1">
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
              </section>
            }

            @case ('products') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                        {{ i18n.dict().home.productsEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.productsHeading }}
                      </h2>
                      <p class="text-sm sm:text-base text-white/60 max-w-xl">
                        {{ i18n.dict().home.productsSub }}
                      </p>
                    </div>
                    <a
                      [routerLink]="i18n.link('/digital-products')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.viewAllProducts }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    @for (prod of featuredProducts(); track prod.id) {
                      <article
                        class="group surface-card-elevated rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#A879FF]/45 transition-all duration-150"
                      >
                        <div class="space-y-4">
                          <div class="flex items-center justify-between">
                            <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A879FF]/25 to-[#5C9DFF]/25 border border-white/15 flex items-center justify-center font-display font-bold text-sm text-white">
                              {{ prod.logoText }}
                            </span>
                            <span class="text-xs text-white/55">
                              {{ prod.category }} · {{ prod.status }}
                            </span>
                          </div>
                          <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                            {{ prod.translations[i18n.lang()].title }}
                          </h3>
                          <p class="text-sm text-white/65 leading-relaxed">
                            {{ prod.translations[i18n.lang()].tagline }}
                          </p>
                        </div>
                        <div class="space-y-4">
                          <div class="aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.06]">
                            <app-media-image
                              [src]="prod.coverImage"
                              [alt]="prod.translations[i18n.lang()].title"
                            />
                          </div>
                          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                            @if (prod.externalUrl) {
                              <a
                                [href]="prod.externalUrl"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                              >
                                <span>{{ i18n.dict().products.visitProduct }}</span>
                                <mat-icon class="!text-[15px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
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
                              [routerLink]="i18n.link('/digital-products/' + prod.slug)"
                              class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                            >
                              <span>{{ i18n.dict().products.viewOnPlatform }}</span>
                              <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                            </a>
                          </div>
                        </div>
                      </article>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('partners') {
              <section [class]="'py-12 lg:py-16 border-b border-white/[0.06] overflow-hidden ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-1.5">
                      <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                        {{ i18n.dict().home.partnersEyebrow }}
                      </p>
                      <h2 class="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                        {{ hp()?.partners?.[i18n.lang()]?.title || i18n.dict().home.partnersHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/contact')"
                      class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ hp()?.partners?.[i18n.lang()]?.ctaLabel || i18n.dict().home.partnersCta }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="partner-carousel-viewport overflow-hidden py-2">
                    <div class="partner-carousel-track gap-4 sm:gap-6">
                      @for (partner of partnerCarouselItems(); track $index + '-' + partner.name) {
                        @if (partner.url) {
                          <a
                            [href]="partner.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.aria-label]="partner.name"
                            [attr.title]="partner.name"
                            class="w-48 sm:w-56 h-20 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 flex items-center justify-center px-6 text-white/70 hover:text-white transition-all duration-150 shrink-0"
                          >
                            <svg
                              viewBox="0 0 180 40"
                              class="w-full h-9"
                              fill="none"
                              aria-hidden="true"
                            >
                              @switch (partner.monogram) {
                                @case ('KD') {
                                  <rect x="4" y="6" width="28" height="28" rx="7" stroke="currentColor" stroke-width="2" />
                                  <path d="M13 13V27M13 20L22 13M13 20L22 27" stroke="#A879FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                                  <text x="42" y="25" fill="currentColor" font-size="17" font-weight="700" letter-spacing="1.8" font-family="Plus Jakarta Sans, sans-serif">KORA</text>
                                }
                                @case ('NP') {
                                  <circle cx="18" cy="20" r="13" stroke="currentColor" stroke-width="2" />
                                  <path d="M12 24L18 12L24 24H12Z" stroke="#5C9DFF" stroke-width="2" stroke-linejoin="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="16" font-weight="700" letter-spacing="1.4" font-family="Plus Jakarta Sans, sans-serif">NOVAPAY</text>
                                }
                                @case ('AF') {
                                  <polygon points="18,6 32,20 18,34 4,20" stroke="#A879FF" stroke-width="2" />
                                  <circle cx="18" cy="20" r="4" fill="currentColor" />
                                  <text x="42" y="25" fill="currentColor" font-size="17" font-weight="700" letter-spacing="1.6" font-family="Plus Jakarta Sans, sans-serif">ATLAS</text>
                                }
                                @case ('MS') {
                                  <rect x="5" y="7" width="26" height="26" rx="13" stroke="#5C9DFF" stroke-width="2" />
                                  <path d="M18 13V27M11 20H25" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="16" font-weight="700" letter-spacing="1.2" font-family="Plus Jakarta Sans, sans-serif">MEDISYNC</text>
                                }
                                @case ('VA') {
                                  <path d="M6 10L18 31L30 10" stroke="#A879FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                                  <line x1="12" y1="10" x2="24" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="15.5" font-weight="700" letter-spacing="1.4" font-family="Plus Jakarta Sans, sans-serif">VANGUARD</text>
                                }
                                @default {
                                  <path d="M11 27C7.7 27 5 24.3 5 21C5 18 7.2 15.5 10.1 15.1C11.1 11.6 14.3 9 18 9C22.4 9 26 12.6 26 17C28.8 17.4 31 19.8 31 22.6C31 25.6 28.5 28 25.5 28H11V27Z" stroke="#5C9DFF" stroke-width="2" stroke-linejoin="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="15.5" font-weight="700" letter-spacing="1.2" font-family="Plus Jakarta Sans, sans-serif">{{ partner.name.split(' ')[0].toUpperCase() }}</text>
                                }
                              }
                            </svg>
                          </a>
                        } @else {
                          <div
                            [attr.aria-label]="partner.name"
                            [attr.title]="partner.name"
                            class="w-48 sm:w-56 h-20 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 flex items-center justify-center px-6 text-white/70 hover:text-white transition-all duration-150 shrink-0"
                          >
                            <svg
                              viewBox="0 0 180 40"
                              class="w-full h-9"
                              fill="none"
                              aria-hidden="true"
                            >
                              @switch (partner.monogram) {
                                @case ('KD') {
                                  <rect x="4" y="6" width="28" height="28" rx="7" stroke="currentColor" stroke-width="2" />
                                  <path d="M13 13V27M13 20L22 13M13 20L22 27" stroke="#A879FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                                  <text x="42" y="25" fill="currentColor" font-size="17" font-weight="700" letter-spacing="1.8" font-family="Plus Jakarta Sans, sans-serif">KORA</text>
                                }
                                @case ('NP') {
                                  <circle cx="18" cy="20" r="13" stroke="currentColor" stroke-width="2" />
                                  <path d="M12 24L18 12L24 24H12Z" stroke="#5C9DFF" stroke-width="2" stroke-linejoin="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="16" font-weight="700" letter-spacing="1.4" font-family="Plus Jakarta Sans, sans-serif">NOVAPAY</text>
                                }
                                @case ('AF') {
                                  <polygon points="18,6 32,20 18,34 4,20" stroke="#A879FF" stroke-width="2" />
                                  <circle cx="18" cy="20" r="4" fill="currentColor" />
                                  <text x="42" y="25" fill="currentColor" font-size="17" font-weight="700" letter-spacing="1.6" font-family="Plus Jakarta Sans, sans-serif">ATLAS</text>
                                }
                                @case ('MS') {
                                  <rect x="5" y="7" width="26" height="26" rx="13" stroke="#5C9DFF" stroke-width="2" />
                                  <path d="M18 13V27M11 20H25" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="16" font-weight="700" letter-spacing="1.2" font-family="Plus Jakarta Sans, sans-serif">MEDISYNC</text>
                                }
                                @case ('VA') {
                                  <path d="M6 10L18 31L30 10" stroke="#A879FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                                  <line x1="12" y1="10" x2="24" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="15.5" font-weight="700" letter-spacing="1.4" font-family="Plus Jakarta Sans, sans-serif">VANGUARD</text>
                                }
                                @default {
                                  <path d="M11 27C7.7 27 5 24.3 5 21C5 18 7.2 15.5 10.1 15.1C11.1 11.6 14.3 9 18 9C22.4 9 26 12.6 26 17C28.8 17.4 31 19.8 31 22.6C31 25.6 28.5 28 25.5 28H11V27Z" stroke="#5C9DFF" stroke-width="2" stroke-linejoin="round" />
                                  <text x="40" y="25" fill="currentColor" font-size="15.5" font-weight="700" letter-spacing="1.2" font-family="Plus Jakarta Sans, sans-serif">{{ partner.name.split(' ')[0].toUpperCase() }}</text>
                                }
                              }
                            </svg>
                          </div>
                        }
                      }
                    </div>
                  </div>
                </div>
              </section>
            }

            @case ('whyUs') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2 max-w-2xl">
                      <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                        {{ i18n.dict().home.whyEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ hp()?.whyUs?.[i18n.lang()]?.title }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/about')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.whyCta }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    @for (item of hp()?.whyUs?.[i18n.lang()]?.items || []; track item.title; let i = $index) {
                      <div class="pt-6 border-t border-[#A879FF]/25 space-y-3">
                        <span class="font-mono-nums text-xs text-[#5C9DFF]/80">0{{ i + 1 }}</span>
                        <h3 class="font-display text-lg font-semibold text-white">
                          {{ item.title }}
                        </h3>
                        <p class="text-sm text-white/60 leading-relaxed">
                          {{ item.description }}
                        </p>
                      </div>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('process') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                        {{ i18n.dict().home.processEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.processHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/start-project')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-accent whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.processCta }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
                    @for (step of hp()?.processSteps || []; track step.key; let idx = $index) {
                      <div class="surface-card rounded-xl p-5 space-y-3 hover:border-[#5C9DFF]/35 transition-colors">
                        <span class="font-mono-nums text-xs text-[#5C9DFF]">0{{ idx + 1 }}</span>
                        <h3 class="font-display text-base font-semibold text-white">
                          {{ step[i18n.lang()].title }}
                        </h3>
                        <p class="text-xs text-white/60 leading-relaxed">
                          {{ step[i18n.lang()].detail }}
                        </p>
                      </div>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('technologies') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                        {{ i18n.dict().home.techEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.techHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/services')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.techCta }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    @for (group of hp()?.techStack || []; track group.category) {
                      <div class="surface-card rounded-xl p-6 space-y-3 hover:border-[#A879FF]/30 transition-colors">
                        <h3 class="font-display text-base font-semibold text-white">
                          {{ group.category }}
                        </h3>
                        <p class="text-sm text-white/65 leading-relaxed">
                          {{ group.items.join(' · ') }}
                        </p>
                      </div>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('insights') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                        {{ i18n.dict().home.insightsEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.insightsHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/insights')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.viewAllInsights }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    @for (art of visibleArticles().slice(0, 3); track art.id) {
                      <a
                        [routerLink]="i18n.link('/insights/' + art.slug)"
                        class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-[#A879FF]/35 transition-colors"
                      >
                        <div class="aspect-[16/10] overflow-hidden">
                          <app-media-image
                            [src]="art.coverImage"
                            [alt]="art.translations[i18n.lang()].title"
                          />
                        </div>
                        <div class="p-6 space-y-3">
                          <p class="text-xs text-white/50">
                            {{ art.category }} · <span class="font-mono-nums">{{ art.readTimeMinutes }}</span> {{ i18n.dict().insights.minRead }}
                          </p>
                          <h3 class="font-display text-lg font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                            {{ art.translations[i18n.lang()].title }}
                          </h3>
                          <p class="text-sm text-white/60 leading-relaxed line-clamp-3">
                            {{ art.translations[i18n.lang()].excerpt }}
                          </p>
                        </div>
                      </a>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('faq') {
              <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div class="space-y-2">
                      <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                        {{ i18n.dict().home.faqEyebrow }}
                      </p>
                      <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {{ i18n.dict().home.faqHeading }}
                      </h2>
                    </div>
                    <a
                      [routerLink]="i18n.link('/faq')"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                    >
                      <span>{{ i18n.dict().home.viewAllFaq }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF]">arrow_forward</mat-icon>
                    </a>
                  </div>

                  <div class="divide-y divide-white/10 border-y border-white/10">
                    @for (faq of store.faqs().slice(0, 4); track faq.id) {
                      <div class="py-5">
                        <button
                          type="button"
                          (click)="toggleFaq(faq.id)"
                          class="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span class="font-display text-base font-medium text-white">
                            {{ faq[i18n.lang()].question }}
                          </span>
                          <mat-icon class="text-[#A879FF]/75 shrink-0">
                            {{ openFaqId() === faq.id ? 'remove' : 'add' }}
                          </mat-icon>
                        </button>
                        @if (openFaqId() === faq.id) {
                          <p class="mt-3 text-sm text-white/65 leading-relaxed pr-8">
                            {{ faq[i18n.lang()].answer }}
                          </p>
                        }
                      </div>
                    }
                  </div>
                </div>
              </section>
            }

            @case ('cta') {
              <section [class]="'py-24 lg:py-28 ' + sectionBgClass(sIdx)">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                  <div class="accent-rule mx-auto"></div>
                  <h2 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
                    {{ hp()?.cta?.[i18n.lang()]?.title }}
                  </h2>
                  <p class="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                    {{ hp()?.cta?.[i18n.lang()]?.description }}
                  </p>
                  <div class="pt-2">
                    <a
                      [routerLink]="i18n.link('/start-project')"
                      class="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-accent"
                    >
                      <span>{{ hp()?.cta?.[i18n.lang()]?.buttonLabel }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
                    </a>
                  </div>
                </div>
              </section>
            }
          }
      }
    }
  `,
})
export class HomePage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly hp = this.store.homepage;
  readonly openFaqId = signal<string | null>(null);
  private readonly nowSignal = signal<Date>(new Date());

  // Founded Nov 24, 2025 -> 1 year on Nov 24, 2026; increments +1 every November 24
  readonly yearsOfExistence = computed(() => {
    const now = this.nowSignal();
    const startYear = 2025;
    let years = now.getFullYear() - startYear;
    const reachedAnniversary =
      now.getMonth() > 10 || (now.getMonth() === 10 && now.getDate() >= 24);
    if (!reachedAnniversary) {
      years -= 1;
    }
    return Math.max(1, years);
  });

  // Baseline 7 projects on 2026-11-23, increments +1 every 2 months
  readonly projectsCompleted = computed(() => {
    const now = this.nowSignal();
    const baseCount = 7;
    const baseYear = 2026;
    const baseMonth = 10;
    const baseDay = 23;
    let monthsElapsed =
      (now.getFullYear() - baseYear) * 12 + (now.getMonth() - baseMonth);
    if (now.getDate() < baseDay) {
      monthsElapsed -= 1;
    }
    if (monthsElapsed <= 0) {
      return baseCount;
    }
    return baseCount + Math.floor(monthsElapsed / 2);
  });

  readonly productCount = computed(() =>
    Math.max(4, this.store.products().length),
  );

  readonly partnerList = computed(() => {
    const configured = this.hp()?.partners?.items;
    if (configured && configured.length > 0) return configured;
    return [
      {
        name: 'Kora Distribution Group',
        monogram: 'KD',
        sectorEn: 'Enterprise Supply Chain & ERP',
        sectorFr: 'Logistique & ERP Entreprise',
        url: 'https://kora-suite.synkronis.com',
      },
      {
        name: 'NovaPay Financial',
        monogram: 'NP',
        sectorEn: 'Payment Infrastructure',
        sectorFr: 'Infrastructure de Paiement',
        url: 'https://novapay.synkronis.com',
      },
      {
        name: 'Atlas Freight Systems',
        monogram: 'AF',
        sectorEn: 'International Logistics & Customs',
        sectorFr: 'Transport & Douanes B2B',
        url: 'https://atlas-freight.synkronis.com',
      },
      {
        name: 'MediSync Health',
        monogram: 'MS',
        sectorEn: 'Clinical & Healthcare Operations',
        sectorFr: 'Systèmes Cliniques & Santé',
        url: 'https://medisync.synkronis.com',
      },
      {
        name: 'Vanguard Architecture',
        monogram: 'VA',
        sectorEn: 'Architectural Engineering',
        sectorFr: 'Ingénierie & Architecture',
        url: 'https://vanguard-arch.synkronis.com',
      },
      {
        name: 'CloudCore Infrastructure',
        monogram: 'CC',
        sectorEn: 'Cloud & DevSecOps Partner',
        sectorFr: 'Infrastructure Cloud & Sécurité',
      },
    ];
  });

  readonly partnerCarouselItems = computed(() => {
    const list = this.partnerList();
    return [...list, ...list];
  });

  readonly orderedSections = computed(() => {
    const fallback = [
      {id: 'hero', visible: true, order: 1},
      {id: 'partners', visible: true, order: 2},
      {id: 'intro', visible: true, order: 3},
      {id: 'services', visible: true, order: 4},
      {id: 'portfolio', visible: true, order: 5},
      {id: 'products', visible: true, order: 6},
      {id: 'whyUs', visible: true, order: 7},
      {id: 'process', visible: true, order: 8},
      {id: 'technologies', visible: true, order: 9},
      {id: 'insights', visible: true, order: 10},
      {id: 'faq', visible: true, order: 11},
      {id: 'cta', visible: true, order: 12},
    ];
    const order = this.hp()?.sectionsOrder ? [...this.hp()!.sectionsOrder] : fallback;
    if (!order.some((s) => s.id === 'partners')) {
      order.push({id: 'partners', visible: true, order: 2});
    }
    return order.sort((a, b) => a.order - b.order);
  });

  readonly visibleSections = computed(() =>
    this.orderedSections().filter((s) => s.visible),
  );

  sectionBgClass(index: number): string {
    return index % 2 === 0
      ? 'bg-[#06070D]/92'
      : 'bg-[#141828]/58 backdrop-blur-[1px]';
  }

  readonly visibleServices = computed(() =>
    this.store
      .services()
      .filter((s) => (this.i18n.lang() === 'fr' ? s.publishedFr : s.publishedEn)),
  );

  readonly featuredProjects = computed(() =>
    this.store
      .projects()
      .filter((p) => p.featured && (this.i18n.lang() === 'fr' ? p.publishedFr : p.publishedEn))
      .slice(0, 3),
  );

  readonly featuredProducts = computed(() =>
    this.store
      .products()
      .filter((pr) => pr.featured && (this.i18n.lang() === 'fr' ? pr.publishedFr : pr.publishedEn))
      .slice(0, 3),
  );

  readonly visibleArticles = computed(() =>
    this.store
      .articles()
      .filter((a) => (this.i18n.lang() === 'fr' ? a.publishedFr : a.publishedEn)),
  );

  constructor() {
    effect(() => {
      const settings = this.store.settings();
      const lang = this.i18n.lang();
      if (settings) {
        const seo = lang === 'fr' ? settings.seoDefaultsFr : settings.seoDefaultsEn;
        if (seo) this.store.setSeo(seo.title, seo.description);
      }
    });
  }

  ngOnInit(): void {
    this.store.trackPageView(`/${this.i18n.lang()}`, this.i18n.lang(), 'home');
    if (isPlatformBrowser(this.platformId)) {
      const timer = setInterval(() => this.nowSignal.set(new Date()), 60000);
      this.destroyRef.onDestroy(() => clearInterval(timer));
    }
  }

  toggleFaq(id: string): void {
    this.openFaqId.update((curr) => (curr === id ? null : id));
  }
}
