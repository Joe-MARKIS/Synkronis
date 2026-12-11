import {isPlatformBrowser} from '@angular/common';
import {
  afterNextRender,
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
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {ContactSection} from '../../../shared/components/contact-section/contact-section';
import {MediaImage} from '../../../shared/components/media-image/media-image';
import {RevealDirective} from '../../../shared/directives/reveal.directive';
import {SpotlightDirective} from '../../../shared/directives/spotlight.directive';

interface AccentTheme {
  hex: string;
  spot: string;
  topBar: string;
  iconBg: string;
}

const SERVICE_ACCENTS: AccentTheme[] = [
  {
    hex: '#A879FF',
    spot: 'rgba(168, 121, 255, 0.16)',
    topBar: 'from-[#A879FF]/80 via-[#A879FF]/30 to-transparent',
    iconBg: 'rgba(168, 121, 255, 0.14)',
  },
  {
    hex: '#5C9DFF',
    spot: 'rgba(92, 157, 255, 0.16)',
    topBar: 'from-[#5C9DFF]/80 via-[#5C9DFF]/30 to-transparent',
    iconBg: 'rgba(92, 157, 255, 0.14)',
  },
  {
    hex: '#38BDF8',
    spot: 'rgba(56, 189, 248, 0.16)',
    topBar: 'from-[#38BDF8]/80 via-[#38BDF8]/30 to-transparent',
    iconBg: 'rgba(56, 189, 248, 0.14)',
  },
  {
    hex: '#34D399',
    spot: 'rgba(52, 211, 153, 0.15)',
    topBar: 'from-[#34D399]/80 via-[#34D399]/30 to-transparent',
    iconBg: 'rgba(52, 211, 153, 0.14)',
  },
  {
    hex: '#818CF8',
    spot: 'rgba(129, 140, 248, 0.16)',
    topBar: 'from-[#818CF8]/80 via-[#818CF8]/30 to-transparent',
    iconBg: 'rgba(129, 140, 248, 0.14)',
  },
  {
    hex: '#FBBF24',
    spot: 'rgba(251, 191, 36, 0.14)',
    topBar: 'from-[#FBBF24]/80 via-[#FBBF24]/30 to-transparent',
    iconBg: 'rgba(251, 191, 36, 0.13)',
  },
  {
    hex: '#FB7185',
    spot: 'rgba(251, 113, 133, 0.15)',
    topBar: 'from-[#FB7185]/80 via-[#FB7185]/30 to-transparent',
    iconBg: 'rgba(251, 113, 133, 0.14)',
  },
  {
    hex: '#2DD4BF',
    spot: 'rgba(45, 212, 191, 0.15)',
    topBar: 'from-[#2DD4BF]/80 via-[#2DD4BF]/30 to-transparent',
    iconBg: 'rgba(45, 212, 191, 0.14)',
  },
];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home-page',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatIconModule,
    MediaImage,
    ContactSection,
    RevealDirective,
    SpotlightDirective,
  ],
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
            <section class="relative overflow-hidden border-b border-white/[0.06] bg-[#06070D]">
              <!-- Ambient Cinematic Backdrop + Drifting Dual-Tone Mesh Glow -->
              <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <img
                  [src]="hp()?.hero?.image || '/assets/aistudio/CF2DB28F-4428-4022-835D-843D67BDFB8D_81500793.png'"
                  alt="Synkron Informatics Services Background"
                  class="block w-full h-full object-cover object-center opacity-90"
                  referrerpolicy="no-referrer"
                />
                <div
                  class="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#A879FF]/22 blur-[120px] animate-ambient-drift"
                ></div>
                <div
                  class="absolute -bottom-32 right-0 w-[30rem] h-[30rem] rounded-full bg-[#38BDF8]/18 blur-[130px] animate-ambient-drift"
                ></div>
                <div
                  class="absolute inset-0 bg-gradient-to-r from-[#06070D]/80 via-[#06070D]/35 to-[#06070D]/20"
                ></div>
                <div
                  class="absolute inset-0 bg-gradient-to-t from-[#06070D] via-transparent to-[#06070D]/30"
                ></div>
              </div>

              <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                  <div class="lg:col-span-6 flex flex-col justify-center space-y-7">
                    <h1
                      class="font-display font-semibold tracking-tight headline-balance leading-[1.06] text-gradient-brand animate-hero-rise"
                      style="font-size: clamp(2.25rem, 4.3vw, 3.85rem);"
                    >
                      {{ hp()?.hero?.[i18n.lang()]?.title || 'We Build Digital Solutions That Move You Forward.' }}
                    </h1>
                    <p class="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl animate-hero-rise-delay-1">
                      {{ hp()?.hero?.[i18n.lang()]?.description }}
                    </p>
                    <div class="flex flex-wrap items-center gap-4 pt-1 animate-hero-rise-delay-2">
                      <a
                        [routerLink]="i18n.link('/start-project')"
                        class="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
                      >
                        <span>{{ hp()?.hero?.[i18n.lang()]?.primaryCta }}</span>
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                      </a>
                      <a
                        [routerLink]="i18n.link('/services')"
                        class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ hp()?.hero?.[i18n.lang()]?.secondaryCta }}</span>
                      </a>
                    </div>
                    <div class="pt-3 animate-hero-rise-delay-2">
                      <button
                        type="button"
                        (click)="scrollToNextSection()"
                        class="group inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
                      >
                        <mat-icon class="!text-[16px] !w-4 !h-4 text-[#A879FF] transition-transform duration-200 group-hover:translate-y-0.5">south</mat-icon>
                        <span>{{ i18n.dict().home.scrollCue }}</span>
                      </button>
                    </div>
                  </div>

                  <div class="lg:col-span-6 flex items-center animate-hero-rise-delay-2">
                    <div class="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 w-full">
                      <div
                        appSpotlight
                        spotlightColor="rgba(168, 121, 255, 0.22)"
                        class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#A879FF]/25 overflow-hidden"
                      >
                        <div class="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#A879FF] to-transparent mb-2"></div>
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ displayYears() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#A879FF]">
                          {{ i18n.dict().home.statYearsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/65">
                          {{ i18n.dict().home.statYearsSub }}
                        </p>
                      </div>

                      <div
                        appSpotlight
                        spotlightColor="rgba(92, 157, 255, 0.22)"
                        class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#5C9DFF]/25 overflow-hidden"
                      >
                        <div class="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#5C9DFF] to-transparent mb-2"></div>
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ displayProjects() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#5C9DFF]">
                          {{ i18n.dict().home.statProjectsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/65">
                          {{ i18n.dict().home.statProjectsSub }}
                        </p>
                      </div>

                      <div
                        appSpotlight
                        spotlightColor="rgba(56, 189, 248, 0.22)"
                        class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#38BDF8]/25 overflow-hidden"
                      >
                        <div class="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#38BDF8] to-transparent mb-2"></div>
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ displayProducts() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#38BDF8]">
                          {{ i18n.dict().home.statProductsLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/65">
                          {{ i18n.dict().home.statProductsSub }}
                        </p>
                      </div>

                      <div
                        appSpotlight
                        spotlightColor="rgba(52, 211, 153, 0.2)"
                        class="liquid-glass-subtle rounded-2xl p-4 sm:p-6 space-y-1.5 sm:space-y-2 border border-[#34D399]/25 overflow-hidden"
                      >
                        <div class="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#34D399] to-transparent mb-2"></div>
                        <p class="font-display font-mono-nums text-3xl sm:text-5xl font-semibold text-white">
                          {{ displayUptime() }}
                        </p>
                        <p class="font-display text-xs sm:text-sm font-semibold text-[#34D399]">
                          {{ i18n.dict().home.statUptimeLabel }}
                        </p>
                        <p class="text-[11px] sm:text-xs text-white/65">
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
            <section id="after-hero" [class]="'relative py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div appReveal class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
                    <div class="accent-rule"></div>
                    <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight headline-balance text-gradient-brand">
                      {{ hp()?.intro?.[i18n.lang()]?.title }}
                    </h2>
                    <p class="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                      {{ hp()?.intro?.[i18n.lang()]?.body }}
                    </p>
                    <div class="pt-1">
                      <a
                        [routerLink]="i18n.link('/about')"
                        class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-subtle-color"
                      >
                        <span>{{ hp()?.intro?.[i18n.lang()]?.linkLabel }}</span>
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                      </a>
                    </div>
                  </div>
                  <div class="lg:col-span-6">
                    <div
                      appSpotlight
                      spotlightColor="rgba(168, 121, 255, 0.16)"
                      class="group surface-card-elevated rounded-2xl overflow-hidden aspect-[16/10] lg:h-full relative"
                    >
                      <app-media-image
                        src="/src/assets/images/about_studio_workspace_1795465448383.jpg"
                        alt="Synkron Informatics Services Engineering Studio"
                        imgClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/65 via-transparent to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          }

          @case ('services') {
            <section [class]="'relative overflow-hidden py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#A879FF]/8 blur-[120px]"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div appReveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.viewAllServices }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  @for (svc of visibleServices(); track svc.id; let idx = $index) {
                    @let accent = serviceAccent(idx);
                    <a
                      appReveal
                      [revealDelay]="(idx % 3) * 70"
                      appSpotlight
                      [spotlightColor]="accent.spot"
                      [routerLink]="i18n.link('/services/' + svc.slug)"
                      class="group surface-card rounded-2xl flex flex-col justify-between overflow-hidden hover:border-white/25"
                    >
                      <div [class]="'h-[2px] w-full bg-gradient-to-r ' + accent.topBar"></div>
                      <div class="aspect-[16/9] overflow-hidden relative">
                        <app-media-image
                          [src]="svc.coverImage"
                          [alt]="svc.translations[i18n.lang()].title"
                          imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F17] via-[#0E0F17]/20 to-transparent"></div>
                      </div>
                      <div class="p-6 flex-1 flex flex-col justify-between gap-5">
                        <div class="space-y-3">
                          <div class="flex items-center justify-between text-white/45">
                            <span class="font-mono-nums text-xs font-medium" [style.color]="accent.hex">
                              {{ (idx + 1).toString().padStart(2, '0') }} · {{ svc.category }}
                            </span>
                            <span
                              class="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0"
                              [style.background-color]="accent.iconBg"
                            >
                              <mat-icon class="!text-[19px]" [style.color]="accent.hex">{{ svc.icon }}</mat-icon>
                            </span>
                          </div>
                          <h3 class="font-display text-xl font-semibold text-white transition-colors duration-200 group-hover:text-white">
                            {{ svc.translations[i18n.lang()].title }}
                          </h3>
                          <p class="text-sm text-white/65 leading-relaxed">
                            {{ svc.translations[i18n.lang()].summary }}
                          </p>
                        </div>
                        <div class="flex items-center gap-1.5 text-xs font-medium transition-colors pt-2 border-t border-white/[0.06]" [style.color]="accent.hex">
                          <span>{{ i18n.dict().services.learnMore }}</span>
                          <mat-icon class="!text-[16px] !w-4 !h-4 transition-transform duration-200 group-hover:translate-x-1">arrow_forward</mat-icon>
                        </div>
                      </div>
                    </a>
                  }
                </div>
              </div>
            </section>
          }

          @case ('portfolio') {
            <section [class]="'relative overflow-hidden py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#5C9DFF]/8 blur-[130px]"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div appReveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div class="space-y-2">
                    <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
                      {{ i18n.dict().home.portfolioEyebrow }}
                    </p>
                    <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {{ i18n.dict().home.portfolioHeading }}
                      <span class="font-mono-nums text-lg sm:text-xl text-[#5C9DFF]/85 ml-1.5">({{ projectsCompleted() }})</span>
                    </h2>
                  </div>
                  <a
                    [routerLink]="i18n.link('/portfolio')"
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.viewAllProjects }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                @if (featuredProjects().length >= 3) {
                  @let flagship = featuredProjects()[0];
                  <article
                    appReveal
                    appSpotlight
                    spotlightColor="rgba(92, 157, 255, 0.16)"
                    class="group surface-card-elevated rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-[#5C9DFF]/40"
                  >
                    <div class="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden">
                      <app-media-image
                        [src]="flagship.coverImage"
                        [alt]="flagship.translations[i18n.lang()].title"
                        imgClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#11131E]/75 via-transparent to-transparent"></div>
                    </div>
                    <div class="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
                      <div class="space-y-3">
                        <p class="text-xs text-[#5C9DFF] font-medium">
                          {{ flagship.category }} · <span class="font-mono-nums text-white/60">{{ flagship.period }}</span> · <span class="text-[#34D399]">{{ flagship.status }}</span>
                        </p>
                        <h3 class="font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                          {{ flagship.translations[i18n.lang()].title || flagship.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                        </h3>
                        <p class="text-sm sm:text-base text-white/65 leading-relaxed">
                          {{ flagship.translations[i18n.lang()].shortDesc || flagship.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
                        </p>
                        <p class="text-xs text-white/50 font-mono-nums pt-1">
                          {{ flagship.technologies.slice(0, 5).join(' · ') }}
                        </p>
                      </div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.08]">
                        @if (flagship.externalUrl) {
                          <a
                            [href]="flagship.externalUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                          >
                            <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                            <mat-icon class="!text-[15px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
                          </a>
                        } @else {
                          <span
                            class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                          >
                            <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                            <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                          </span>
                        }
                        <a
                          [routerLink]="i18n.link('/portfolio/' + flagship.slug)"
                          class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                        >
                          <span>{{ i18n.dict().portfolio.viewOnPlatform }}</span>
                          <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                        </a>
                      </div>
                    </div>
                  </article>

                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    @for (proj of featuredProjects().slice(1); track proj.id; let idx = $index) {
                      <article
                        appReveal
                        [revealDelay]="(idx % 3) * 70"
                        appSpotlight
                        spotlightColor="rgba(92, 157, 255, 0.14)"
                        class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-[#5C9DFF]/35"
                      >
                        <div class="aspect-[4/3] overflow-hidden relative">
                          <app-media-image
                            [src]="proj.coverImage"
                            [alt]="proj.translations[i18n.lang()].title"
                            imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          />
                          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F17]/60 via-transparent to-transparent"></div>
                        </div>
                        <div class="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div class="space-y-2">
                            <p class="text-xs text-white/55">
                              {{ proj.category }} · <span class="font-mono-nums">{{ proj.period }}</span> · <span class="text-[#38BDF8]">{{ proj.status }}</span>
                            </p>
                            <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                              {{ proj.translations[i18n.lang()].title || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                            </h3>
                            <p class="text-sm text-white/60 leading-relaxed">
                              {{ proj.translations[i18n.lang()].shortDesc || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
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
                } @else {
                  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    @for (proj of featuredProjects(); track proj.id; let idx = $index) {
                      <article
                        appReveal
                        [revealDelay]="(idx % 3) * 70"
                        appSpotlight
                        spotlightColor="rgba(92, 157, 255, 0.14)"
                        class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-[#5C9DFF]/35"
                      >
                        <div class="aspect-[4/3] overflow-hidden relative">
                          <app-media-image
                            [src]="proj.coverImage"
                            [alt]="proj.translations[i18n.lang()].title"
                            imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          />
                        </div>
                        <div class="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div class="space-y-2">
                            <p class="text-xs text-white/55">
                              {{ proj.category }} · <span class="font-mono-nums">{{ proj.period }}</span> · <span class="text-[#38BDF8]">{{ proj.status }}</span>
                            </p>
                            <h3 class="font-display text-xl font-semibold text-white group-hover:text-[#5C9DFF] transition-colors">
                              {{ proj.translations[i18n.lang()].title || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                            </h3>
                            <p class="text-sm text-white/60 leading-relaxed">
                              {{ proj.translations[i18n.lang()].shortDesc || proj.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].shortDesc }}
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
                }
              </div>
            </section>
          }

          @case ('products') {
            <section [class]="'relative overflow-hidden py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-[#38BDF8]/10 blur-[130px]"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div appReveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div class="space-y-2">
                    <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                      {{ i18n.dict().home.productsEyebrow }}
                    </p>
                    <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {{ i18n.dict().home.productsHeading }}
                      <span class="font-mono-nums text-lg sm:text-xl text-[#A879FF]/85 ml-1.5">({{ productCount() }})</span>
                    </h2>
                    <p class="text-sm sm:text-base text-white/60 max-w-xl">
                      {{ i18n.dict().home.productsSub }}
                    </p>
                  </div>
                  <a
                    [routerLink]="i18n.link('/digital-products')"
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.viewAllProducts }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  @for (prod of featuredProducts(); track prod.id; let idx = $index) {
                    @let accent = productAccent(idx);
                    <article
                      appReveal
                      [revealDelay]="(idx % 2) * 80"
                      appSpotlight
                      [spotlightColor]="accent.spot"
                      class="group surface-card-elevated rounded-2xl p-6 flex flex-col justify-between gap-5 overflow-hidden hover:border-white/25"
                    >
                      <div [class]="'absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ' + accent.topBar"></div>
                      <div class="space-y-4">
                        <div class="flex items-center justify-between gap-3">
                          <span
                            class="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                            [style.background-color]="accent.iconBg"
                            [style.color]="accent.hex"
                          >
                            {{ prod.logoText }}
                          </span>
                          <span class="text-xs text-white/60">
                            {{ prod.category }} ·
                            <span
                              class="font-medium"
                              [style.color]="isUnderConstruction(prod.status) ? '#FBBF24' : '#34D399'"
                            >
                              {{ prod.status }}
                            </span>
                          </span>
                        </div>
                        <h3 class="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-white transition-colors">
                          {{ prod.translations[i18n.lang()].title || prod.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].title }}
                        </h3>
                        <p class="text-sm text-white/65 leading-relaxed">
                          {{ prod.translations[i18n.lang()].tagline || prod.translations[i18n.lang() === 'fr' ? 'en' : 'fr'].tagline }}
                        </p>
                      </div>
                      <div class="space-y-4">
                        <div class="aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08]">
                          <app-media-image
                            [src]="prod.coverImage"
                            [alt]="prod.translations[i18n.lang()].title"
                            imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          />
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                          @if (prod.externalUrl) {
                            <a
                              [href]="prod.externalUrl"
                              target="_blank"
                              rel="noopener noreferrer"
                              class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                            >
                              <span>{{ i18n.dict().products.visitProduct }}</span>
                              <mat-icon class="!text-[15px] !w-4 !h-4 text-[#5C9DFF]">open_in_new</mat-icon>
                            </a>
                          } @else {
                            <span
                              class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                            >
                              <span>{{ i18n.dict().products.visitProduct }}</span>
                              <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                            </span>
                          }
                          <a
                            [routerLink]="i18n.link('/digital-products/' + prod.slug)"
                            class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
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
              <div appReveal class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div class="space-y-1.5">
                    <p class="text-xs font-medium tracking-wide text-[#38BDF8]">
                      {{ i18n.dict().home.partnersEyebrow }}
                    </p>
                    <h2 class="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {{ hp()?.partners?.[i18n.lang()]?.title || i18n.dict().home.partnersHeading }}
                    </h2>
                  </div>
                  <a
                    [routerLink]="i18n.link('/contact')"
                    class="group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ hp()?.partners?.[i18n.lang()]?.ctaLabel || i18n.dict().home.partnersCta }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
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
                          class="w-48 sm:w-56 h-20 rounded-2xl border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#A879FF]/35 flex items-center justify-center px-6 text-white/75 hover:text-white transition-all duration-200 shrink-0"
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
                          class="w-48 sm:w-56 h-20 rounded-2xl border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#5C9DFF]/35 flex items-center justify-center px-6 text-white/75 hover:text-white transition-all duration-200 shrink-0"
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
                <div appReveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.whyCta }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#A879FF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  @for (item of hp()?.whyUs?.[i18n.lang()]?.items || []; track item.title; let i = $index) {
                    @let accent = serviceAccent(i);
                    <div
                      appReveal
                      [revealDelay]="i * 75"
                      class="pt-6 border-t border-white/10 relative space-y-3"
                    >
                      <div [class]="'absolute top-0 left-0 w-16 h-[2px] bg-gradient-to-r ' + accent.topBar"></div>
                      <span class="font-mono-nums text-xs font-medium" [style.color]="accent.hex">0{{ i + 1 }}</span>
                      <h3 class="font-display text-lg font-semibold text-white">
                        {{ item.title }}
                      </h3>
                      <p class="text-sm text-white/65 leading-relaxed">
                        {{ item.description }}
                      </p>
                    </div>
                  }
                </div>
              </div>
            </section>
          }

          @case ('process') {
            <section [class]="'relative overflow-hidden py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute top-10 left-0 w-80 h-80 rounded-full bg-[#A879FF]/8 blur-[120px]"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <!-- Sticky Editorial Header + Visual Preview -->
                  <div appReveal class="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
                    <div class="accent-rule"></div>
                    <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                      {{ i18n.dict().home.processEyebrow }}
                    </p>
                    <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
                      {{ i18n.dict().home.processHeading }}
                    </h2>
                    <div class="pt-1">
                      <a
                        [routerLink]="i18n.link('/start-project')"
                        class="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-accent whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().home.processCta }}</span>
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                      </a>
                    </div>
                    <div
                      appSpotlight
                      spotlightColor="rgba(92, 157, 255, 0.16)"
                      class="hidden lg:block surface-card-elevated rounded-2xl overflow-hidden aspect-[16/10] mt-4 relative group"
                    >
                      <app-media-image
                        src="/src/assets/images/hero_synkron_architecture_1795465447035.jpg"
                        alt="Synkron Engineering Process Architecture"
                        imgClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/70 via-transparent to-transparent"></div>
                    </div>
                  </div>

                  <!-- Connected Vertical Stepped Rail -->
                  <div class="lg:col-span-7 relative space-y-4">
                    <div
                      aria-hidden="true"
                      class="hidden sm:block absolute left-5 top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#A879FF]/50 via-[#5C9DFF]/40 to-[#34D399]/30"
                    ></div>
                    @for (step of hp()?.processSteps || []; track step.key; let idx = $index) {
                      @let accent = serviceAccent(idx);
                      <div
                        appReveal
                        [revealDelay]="idx * 55"
                        appSpotlight
                        [spotlightColor]="accent.spot"
                        class="surface-card rounded-2xl p-5 sm:p-6 sm:ml-12 relative flex items-start gap-4 hover:border-white/25"
                      >
                        <span
                          class="hidden sm:flex absolute -left-12 top-6 w-10 h-10 rounded-xl border border-white/15 bg-[#0D0F18] items-center justify-center font-mono-nums text-xs font-semibold shrink-0"
                          [style.color]="accent.hex"
                        >
                          0{{ idx + 1 }}
                        </span>
                        <div class="space-y-1.5 min-w-0">
                          <div class="flex items-center gap-2 sm:hidden">
                            <span class="font-mono-nums text-xs font-semibold" [style.color]="accent.hex">0{{ idx + 1 }}</span>
                          </div>
                          <h3 class="font-display text-base sm:text-lg font-semibold text-white">
                            {{ step[i18n.lang()].title }}
                          </h3>
                          <p class="text-sm text-white/65 leading-relaxed">
                            {{ step[i18n.lang()].detail }}
                          </p>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </section>
          }

          @case ('technologies') {
            <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div appReveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.techCta }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  @for (group of hp()?.techStack || []; track group.category; let idx = $index) {
                    @let accent = serviceAccent(idx);
                    <div
                      appReveal
                      [revealDelay]="(idx % 3) * 70"
                      appSpotlight
                      [spotlightColor]="accent.spot"
                      class="surface-card rounded-2xl p-6 space-y-3 overflow-hidden hover:border-white/25"
                    >
                      <div class="flex items-center justify-between gap-3">
                        <h3 class="font-display text-base font-semibold text-white">
                          {{ group.category }}
                        </h3>
                        <span
                          class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          [style.background-color]="accent.iconBg"
                        >
                          <mat-icon class="!text-[17px]" [style.color]="accent.hex">{{ techIcon(idx) }}</mat-icon>
                        </span>
                      </div>
                      <p class="text-sm text-white/65 leading-relaxed">
                        {{ group.items.join(' · ') }}
                      </p>
                    </div>
                  }
                </div>
              </div>
            </section>
          }

          @case ('reviews') {
            <section [class]="'relative overflow-hidden py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute -bottom-24 right-10 w-96 h-96 rounded-full bg-[#A879FF]/8 blur-[130px]"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div appReveal class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div class="space-y-2 max-w-2xl">
                    <p class="text-xs font-medium tracking-wide text-[#A879FF]">
                      {{ i18n.dict().home.reviewsEyebrow }}
                    </p>
                    <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {{ i18n.dict().home.reviewsHeading }}
                    </h2>
                    <p class="text-sm sm:text-base text-white/60">
                      {{ i18n.dict().home.reviewsSub }}
                    </p>
                  </div>

                  <div class="flex flex-wrap items-center gap-4">
                    <div class="surface-card rounded-xl px-4 py-2.5 flex items-center gap-3">
                      <div class="flex items-center gap-0.5 text-[#FBBF24]" aria-hidden="true">
                        @for (star of [1, 2, 3, 4, 5]; track star) {
                          <mat-icon class="!text-[16px] !w-4 !h-4">star</mat-icon>
                        }
                      </div>
                      <div class="text-xs text-white/80">
                        <span class="font-mono-nums font-semibold text-white">{{ averageRating() }} / 5</span>
                        <span class="text-white/45 mx-1.5">·</span>
                        <span class="font-mono-nums text-[#5C9DFF]">{{ publishedReviews().length }}</span>
                        <span class="text-white/60 ml-1">{{ i18n.dict().home.reviewsVerifiedLabel }}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="toggleReviewForm()"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-accent whitespace-nowrap cursor-pointer"
                    >
                      <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">
                        {{ reviewFormOpen() ? 'close' : 'rate_review' }}
                      </mat-icon>
                      <span>
                        {{ reviewFormOpen() ? i18n.dict().home.cancelReviewBtn : i18n.dict().home.leaveReviewBtn }}
                      </span>
                    </button>
                  </div>
                </div>

                @if (reviewSubmitted()) {
                  <div class="rounded-2xl p-5 bg-[#34D399]/10 border border-[#34D399]/30 flex items-start gap-3 animate-hero-rise">
                    <mat-icon class="text-[#34D399] shrink-0">check_circle</mat-icon>
                    <div class="space-y-1">
                      <p class="text-sm font-semibold text-white">{{ i18n.dict().home.reviewSuccessTitle }}</p>
                      <p class="text-xs text-white/75">{{ i18n.dict().home.reviewSuccessBody }}</p>
                    </div>
                  </div>
                }

                @if (reviewFormOpen()) {
                  <form
                    [formGroup]="reviewForm"
                    (ngSubmit)="onSubmitReview()"
                    class="surface-card-elevated rounded-2xl p-6 sm:p-8 space-y-6 border border-[#A879FF]/30 animate-hero-rise"
                  >
                    <h3 class="font-display text-lg sm:text-xl font-semibold text-white">
                      {{ i18n.dict().home.reviewFormTitle }}
                    </h3>

                    @if (reviewError()) {
                      <div class="rounded-xl px-4 py-3 text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300">
                        {{ reviewError() }}
                      </div>
                    }

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div class="space-y-1.5">
                        <label for="rev-pub-name" class="block text-xs font-medium text-white/75">
                          {{ i18n.dict().home.reviewNameLabel }} *
                        </label>
                        <input
                          id="rev-pub-name"
                          type="text"
                          formControlName="clientName"
                          class="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F]/80 border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                        />
                      </div>
                      <div class="space-y-1.5">
                        <label for="rev-pub-company" class="block text-xs font-medium text-white/75">
                          {{ i18n.dict().home.reviewCompanyLabel }}
                        </label>
                        <input
                          id="rev-pub-company"
                          type="text"
                          formControlName="company"
                          class="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F]/80 border border-white/10 text-sm text-white focus:outline-none focus:border-[#5C9DFF]"
                        />
                      </div>
                      <div class="space-y-1.5">
                        <label for="rev-pub-role" class="block text-xs font-medium text-white/75">
                          {{ i18n.dict().home.reviewRoleLabel }}
                        </label>
                        <input
                          id="rev-pub-role"
                          type="text"
                          formControlName="role"
                          class="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F]/80 border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                        />
                      </div>
                      <div class="space-y-1.5">
                        <label for="rev-pub-proj" class="block text-xs font-medium text-white/75">
                          {{ i18n.dict().home.reviewProjectLabel }}
                        </label>
                        <input
                          id="rev-pub-proj"
                          type="text"
                          formControlName="projectOrService"
                          class="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F]/80 border border-white/10 text-sm text-white focus:outline-none focus:border-[#5C9DFF]"
                        />
                      </div>
                    </div>

                    <div class="space-y-2">
                      <span class="block text-xs font-medium text-white/75">
                        {{ i18n.dict().home.reviewRatingLabel }}
                      </span>
                      <div class="flex items-center gap-1.5">
                        @for (star of [1, 2, 3, 4, 5]; track star) {
                          <button
                            type="button"
                            (click)="setReviewRating(star)"
                            [attr.aria-label]="star + ' / 5'"
                            class="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
                          >
                            <mat-icon
                              class="!text-[22px] !w-[22px] !h-[22px]"
                              [class.text-[#FBBF24]]="star <= reviewForm.controls.rating.value"
                              [class.text-white/25]="star > reviewForm.controls.rating.value"
                            >
                              {{ star <= reviewForm.controls.rating.value ? 'star' : 'star_border' }}
                            </mat-icon>
                          </button>
                        }
                      </div>
                    </div>

                    <div class="space-y-1.5">
                      <label for="rev-pub-quote" class="block text-xs font-medium text-white/75">
                        {{ i18n.dict().home.reviewQuoteLabel }} *
                      </label>
                      <textarea
                        id="rev-pub-quote"
                        rows="3"
                        formControlName="quote"
                        [placeholder]="i18n.dict().home.reviewQuotePlaceholder"
                        class="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F]/80 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A879FF]"
                      ></textarea>
                    </div>

                    <div class="flex justify-end gap-3">
                      <button
                        type="button"
                        (click)="reviewFormOpen.set(false)"
                        class="px-4 py-2.5 rounded-xl text-xs font-medium border border-white/15 text-white/75 hover:text-white cursor-pointer"
                      >
                        {{ i18n.dict().home.cancelReviewBtn }}
                      </button>
                      <button
                        type="submit"
                        [disabled]="reviewSubmitting()"
                        class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-accent disabled:opacity-50 cursor-pointer"
                      >
                        <span>{{ reviewSubmitting() ? i18n.dict().forms.submitting : i18n.dict().home.reviewSubmitBtn }}</span>
                        <mat-icon class="!text-[16px] !w-4 !h-4">send</mat-icon>
                      </button>
                    </div>
                  </form>
                }

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  @for (rev of publishedReviews(); track rev.id; let idx = $index) {
                    @let accent = serviceAccent(idx);
                    <article
                      appReveal
                      [revealDelay]="(idx % 2) * 80"
                      appSpotlight
                      [spotlightColor]="accent.spot"
                      class="surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 border border-white/[0.08] hover:border-white/25"
                    >
                      <div class="space-y-4">
                        <div class="flex items-center justify-between gap-3">
                          <div class="flex items-center gap-0.5 text-[#FBBF24]" [attr.aria-label]="rev.rating + ' out of 5 stars'">
                            @for (star of [1, 2, 3, 4, 5]; track star) {
                              <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">
                                {{ star <= rev.rating ? 'star' : 'star_border' }}
                              </mat-icon>
                            }
                          </div>
                          @if (rev.projectOrService) {
                            <span class="text-xs font-medium" [style.color]="accent.hex">
                              {{ rev.projectOrService }}
                            </span>
                          }
                        </div>
                        <p class="text-sm sm:text-base text-white/85 leading-relaxed">
                          “{{ i18n.lang() === 'fr' ? (rev.quoteFr || rev.quoteEn) : (rev.quoteEn || rev.quoteFr) }}”
                        </p>
                      </div>

                      <div class="flex items-center gap-3.5 pt-4 border-t border-white/[0.08]">
                        <span
                          class="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center font-display font-bold text-xs shrink-0"
                          [style.background-color]="accent.iconBg"
                          [style.color]="accent.hex"
                        >
                          {{ initialsOf(rev.clientName) }}
                        </span>
                        <div class="min-w-0">
                          <p class="font-display text-sm font-semibold text-white truncate">
                            {{ rev.clientName }}
                          </p>
                          <p class="text-xs text-white/55 truncate">
                            {{
                              (i18n.lang() === 'fr' ? (rev.roleFr || rev.roleEn) : (rev.roleEn || rev.roleFr))
                            }}@if ((rev.roleFr || rev.roleEn) && rev.company) { · }{{ rev.company }}
                          </p>
                        </div>
                      </div>
                    </article>
                  }
                </div>
              </div>
            </section>
          }

          @case ('faq') {
            <section [class]="'py-20 lg:py-24 border-b border-white/[0.06] ' + sectionBgClass(sIdx)">
              <div appReveal class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
                    class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium btn-subtle-color whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.dict().home.viewAllFaq }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="divide-y divide-white/10 border-y border-white/10">
                  @for (faq of store.faqs().slice(0, 4); track faq.id) {
                    <div class="py-5">
                      <button
                        type="button"
                        (click)="toggleFaq(faq.id)"
                        [attr.aria-expanded]="openFaqId() === faq.id"
                        class="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span class="font-display text-base font-medium text-white group-hover:text-[#A879FF] transition-colors">
                          {{ faq[i18n.lang()].question }}
                        </span>
                        <mat-icon
                          class="text-[#A879FF]/80 shrink-0 transition-transform duration-300"
                          [class.rotate-45]="openFaqId() === faq.id"
                        >
                          add
                        </mat-icon>
                      </button>
                      <div class="faq-accordion-grid" [class.is-open]="openFaqId() === faq.id">
                        <div class="faq-accordion-inner">
                          <p class="pt-3 text-sm text-white/65 leading-relaxed pr-8">
                            {{ faq[i18n.lang()].answer }}
                          </p>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </section>
          }

          @case ('cta') {
            <section [class]="'relative overflow-hidden py-24 lg:py-28 ' + sectionBgClass(sIdx)">
              <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div class="w-[34rem] h-56 rounded-full bg-gradient-to-r from-[#A879FF]/15 via-[#5C9DFF]/15 to-[#38BDF8]/15 blur-[110px]"></div>
              </div>
              <div appReveal class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                <div class="accent-rule mx-auto"></div>
                <h2 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
                  {{ hp()?.cta?.[i18n.lang()]?.title }}
                </h2>
                <p class="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                  {{ hp()?.cta?.[i18n.lang()]?.description }}
                </p>
                <div class="pt-2">
                  <a
                    [routerLink]="i18n.link('/start-project')"
                    class="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-accent"
                  >
                    <span>{{ hp()?.cta?.[i18n.lang()]?.buttonLabel }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
                  </a>
                </div>
              </div>
            </section>
          }
        }
      }
      <app-contact-section />
    }
  `,
})
export class HomePage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly fb = inject(FormBuilder);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly hp = this.store.homepage;
  readonly openFaqId = signal<string | null>(null);
  private readonly nowSignal = signal<Date>(new Date());

  readonly reviewFormOpen = signal(false);
  readonly reviewSubmitting = signal(false);
  readonly reviewSubmitted = signal(false);
  readonly reviewError = signal<string | null>(null);

  // Smooth count-up progress (1 for SSR initial value, animates 0 -> 1 cleanly in browser)
  private readonly countProgress = signal<number>(1);

  readonly reviewForm = this.fb.nonNullable.group({
    clientName: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    role: [''],
    projectOrService: [''],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    quote: ['', [Validators.required, Validators.minLength(10)]],
  });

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

  readonly publishedProjects = computed(() =>
    this.store
      .projects()
      .filter((p) => (this.i18n.lang() === 'fr' ? p.publishedFr : p.publishedEn)),
  );

  readonly publishedProducts = computed(() =>
    this.store
      .products()
      .filter((pr) => (this.i18n.lang() === 'fr' ? pr.publishedFr : pr.publishedEn)),
  );

  readonly projectsCompleted = computed(() => this.publishedProjects().length);
  readonly productCount = computed(() => this.publishedProducts().length);

  readonly displayYears = computed(() =>
    Math.max(1, Math.round(this.yearsOfExistence() * this.countProgress())),
  );
  readonly displayProjects = computed(() =>
    Math.round(this.projectsCompleted() * this.countProgress()),
  );
  readonly displayProducts = computed(() =>
    Math.round(this.productCount() * this.countProgress()),
  );
  readonly displayUptime = computed(() => {
    const val = (99.9 * this.countProgress()).toFixed(1);
    return `${val}%`;
  });

  readonly publishedReviews = computed(() =>
    this.store.reviews().filter((r) => r.published),
  );

  readonly averageRating = computed(() => {
    const list = this.publishedReviews();
    if (list.length === 0) return '5.0';
    const sum = list.reduce((acc, r) => acc + (r.rating || 5), 0);
    return (sum / list.length).toFixed(1);
  });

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
      {id: 'reviews', visible: true, order: 10},
      {id: 'faq', visible: true, order: 11},
      {id: 'cta', visible: true, order: 12},
    ];
    const order = (
      this.hp()?.sectionsOrder ? [...this.hp()!.sectionsOrder] : fallback
    ).filter((s) => s.id !== 'insights');
    if (!order.some((s) => s.id === 'partners')) {
      order.push({id: 'partners', visible: true, order: 2});
    }
    if (!order.some((s) => s.id === 'reviews')) {
      order.push({id: 'reviews', visible: true, order: 10});
    }
    return order.sort((a, b) => a.order - b.order);
  });

  readonly visibleSections = computed(() =>
    this.orderedSections().filter((s) => s.visible),
  );

  sectionBgClass(index: number): string {
    return index % 2 === 0
      ? 'bg-[#06070D]/95'
      : 'bg-[#0F1220]/75 backdrop-blur-[2px]';
  }

  serviceAccent(index: number): AccentTheme {
    return SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
  }

  productAccent(index: number): AccentTheme {
    const map = [0, 2, 5, 3];
    return SERVICE_ACCENTS[map[index % map.length]];
  }

  techIcon(index: number): string {
    const icons = ['layers', 'dns', 'smartphone', 'cloud_queue', 'security', 'insights'];
    return icons[index % icons.length];
  }

  isUnderConstruction(status: string | undefined): boolean {
    const s = (status || '').toLowerCase();
    return s.includes('construction') || s.includes('progress') || s.includes('beta');
  }

  readonly visibleServices = computed(() =>
    this.store
      .services()
      .filter((s) => (this.i18n.lang() === 'fr' ? s.publishedFr : s.publishedEn)),
  );

  readonly featuredProjects = computed(() => {
    const pub = this.publishedProjects();
    const feat = pub.filter((p) => p.featured);
    return feat.length > 0 ? feat : pub;
  });

  readonly featuredProducts = computed(() => {
    const pub = this.publishedProducts();
    const feat = pub.filter((pr) => pr.featured);
    return feat.length > 0 ? feat : pub;
  });

  constructor() {
    effect(() => {
      const settings = this.store.settings();
      const lang = this.i18n.lang();
      if (settings) {
        const seo = lang === 'fr' ? settings.seoDefaultsFr : settings.seoDefaultsEn;
        if (seo) this.store.setSeo(seo.title, seo.description);
      }
    });

    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.countProgress.set(1);
        return;
      }

      const duration = 950;
      const start = performance.now();
      let rafId = 0;

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        // Apple easeOutQuart
        const eased = 1 - Math.pow(1 - elapsed, 4);
        this.countProgress.set(eased);
        if (elapsed < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          this.countProgress.set(1);
        }
      };

      this.countProgress.set(0.15);
      rafId = requestAnimationFrame(step);
      this.destroyRef.onDestroy(() => {
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  ngOnInit(): void {
    this.store.trackPageView(`/${this.i18n.lang()}`, this.i18n.lang(), 'home');
    if (isPlatformBrowser(this.platformId)) {
      const timer = setInterval(() => this.nowSignal.set(new Date()), 60000);
      this.destroyRef.onDestroy(() => clearInterval(timer));
    }
  }

  scrollToNextSection(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById('after-hero') || document.querySelector('main section:nth-of-type(2)');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      window.scrollBy({top: Math.round(window.innerHeight * 0.8), behavior: 'smooth'});
    }
  }

  toggleFaq(id: string): void {
    this.openFaqId.update((curr) => (curr === id ? null : id));
  }

  toggleReviewForm(): void {
    this.reviewFormOpen.update((v) => !v);
    this.reviewError.set(null);
  }

  setReviewRating(stars: number): void {
    this.reviewForm.controls.rating.setValue(stars);
  }

  initialsOf(name: string): string {
    return (name || 'C')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  async onSubmitReview(): Promise<void> {
    this.reviewError.set(null);
    if (this.reviewForm.invalid) {
      if (this.reviewForm.controls.quote.errors?.['minlength']) {
        this.reviewError.set(this.i18n.dict().forms.messageMinError);
      } else {
        this.reviewError.set(this.i18n.dict().forms.requiredError);
      }
      return;
    }

    this.reviewSubmitting.set(true);
    try {
      const v = this.reviewForm.getRawValue();
      await this.store.submitReview({
        clientName: v.clientName.trim(),
        company: v.company.trim(),
        role: v.role.trim(),
        projectOrService: v.projectOrService.trim(),
        rating: v.rating,
        quote: v.quote.trim(),
        language: this.i18n.lang(),
      });
      await this.store.loadBootstrap(true);
      this.reviewForm.reset({
        clientName: '',
        company: '',
        role: '',
        projectOrService: '',
        rating: 5,
        quote: '',
      });
      this.reviewFormOpen.set(false);
      this.reviewSubmitted.set(true);
    } catch {
      this.reviewError.set(this.i18n.dict().forms.submitError);
    } finally {
      this.reviewSubmitting.set(false);
    }
  }
}
