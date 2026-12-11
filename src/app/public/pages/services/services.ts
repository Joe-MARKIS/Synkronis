import {ChangeDetectionStrategy, Component, computed, inject, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';
import {RevealDirective} from '../../../shared/directives/reveal.directive';
import {SpotlightDirective} from '../../../shared/directives/spotlight.directive';

const ACCENTS = [
  {hex: '#A879FF', spot: 'rgba(168, 121, 255, 0.16)', bar: 'from-[#A879FF]/80 via-[#A879FF]/30 to-transparent'},
  {hex: '#5C9DFF', spot: 'rgba(92, 157, 255, 0.16)', bar: 'from-[#5C9DFF]/80 via-[#5C9DFF]/30 to-transparent'},
  {hex: '#38BDF8', spot: 'rgba(56, 189, 248, 0.16)', bar: 'from-[#38BDF8]/80 via-[#38BDF8]/30 to-transparent'},
  {hex: '#34D399', spot: 'rgba(52, 211, 153, 0.15)', bar: 'from-[#34D399]/80 via-[#34D399]/30 to-transparent'},
  {hex: '#818CF8', spot: 'rgba(129, 140, 248, 0.16)', bar: 'from-[#818CF8]/80 via-[#818CF8]/30 to-transparent'},
  {hex: '#FBBF24', spot: 'rgba(251, 191, 36, 0.14)', bar: 'from-[#FBBF24]/80 via-[#FBBF24]/30 to-transparent'},
  {hex: '#FB7185', spot: 'rgba(251, 113, 133, 0.15)', bar: 'from-[#FB7185]/80 via-[#FB7185]/30 to-transparent'},
  {hex: '#2DD4BF', spot: 'rgba(45, 212, 191, 0.15)', bar: 'from-[#2DD4BF]/80 via-[#2DD4BF]/30 to-transparent'},
];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-services-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage, RevealDirective, SpotlightDirective],
  template: `
    <section class="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-14">
      <div class="pointer-events-none absolute -top-24 -right-20 w-96 h-96 rounded-full bg-[#A879FF]/12 blur-[130px]"></div>
      <div class="relative max-w-3xl space-y-4 animate-hero-rise">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.services}]" />
        <p class="text-xs font-medium tracking-wide text-[#A879FF]">
          {{ i18n.dict().services.eyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
          {{ i18n.dict().services.heading }}
        </h1>
        <p class="text-base sm:text-lg text-white/70 leading-relaxed">
          {{ i18n.dict().services.subtitle }}
        </p>
      </div>

      <div class="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (svc of publishedServices(); track svc.id; let idx = $index) {
          @let accent = accentFor(idx);
          <a
            appReveal
            [revealDelay]="(idx % 3) * 70"
            appSpotlight
            [spotlightColor]="accent.spot"
            [routerLink]="i18n.link('/services/' + svc.slug)"
            class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-white/25"
          >
            <div [class]="'h-[2px] w-full bg-gradient-to-r ' + accent.bar"></div>
            <div class="aspect-[16/10] overflow-hidden">
              <app-media-image
                [src]="svc.coverImage"
                [alt]="svc.translations[i18n.lang()].title"
                imgClass="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-3">
                <div class="flex items-center justify-between text-xs text-white/55">
                  <span>
                    <span class="font-mono-nums font-medium" [style.color]="accent.hex">0{{ idx + 1 }}</span> · {{ svc.category }}
                  </span>
                  <mat-icon class="!text-[20px] !w-5 !h-5" [style.color]="accent.hex">{{ svc.icon }}</mat-icon>
                </div>
                <h2 class="font-display text-xl font-semibold text-white transition-colors">
                  {{ svc.translations[i18n.lang()].title }}
                </h2>
                <p class="text-sm text-white/65 leading-relaxed">
                  {{ svc.translations[i18n.lang()].summary }}
                </p>
              </div>
              <div class="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium" [style.color]="accent.hex">
                <span>{{ i18n.dict().services.learnMore }}</span>
                <mat-icon class="!text-[16px] !w-4 !h-4 transition-transform duration-200 group-hover:translate-x-1">arrow_forward</mat-icon>
              </div>
            </div>
          </a>
        }
      </div>

      <div appReveal appSpotlight class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="space-y-2">
          <h2 class="font-display text-2xl font-semibold text-white">
            {{ i18n.dict().services.ctaTitle }}
          </h2>
          <p class="text-sm text-white/65">
            {{ i18n.dict().portfolio.ctaSub }}
          </p>
        </div>
        <a
          [routerLink]="i18n.link('/start-project')"
          class="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
        >
          <span>{{ i18n.dict().services.ctaButton }}</span>
          <mat-icon class="!text-[18px] transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</mat-icon>
        </a>
      </div>
    </section>
  `,
})
export class ServicesPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);

  readonly publishedServices = computed(() =>
    this.store
      .services()
      .filter((s) => (this.i18n.lang() === 'fr' ? s.publishedFr : s.publishedEn)),
  );

  accentFor(index: number) {
    return ACCENTS[index % ACCENTS.length];
  }

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().services.eyebrow} — Synkron IS`,
      this.i18n.dict().services.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/services`, this.i18n.lang(), 'services');
  }
}
