import {ChangeDetectionStrategy, Component, inject, OnInit} from '@angular/core';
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
  selector: 'app-about-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage, RevealDirective, SpotlightDirective],
  template: `
    <section class="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      <div class="pointer-events-none absolute -top-24 -left-16 w-96 h-96 rounded-full bg-[#A879FF]/12 blur-[130px]"></div>
      <header class="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch animate-hero-rise">
        <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
          <app-breadcrumbs [items]="[{label: i18n.dict().nav.about}]" />
          <p class="text-xs font-medium tracking-wide text-[#A879FF]">
            {{ i18n.dict().about.eyebrow }}
          </p>
          <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
            {{ i18n.dict().about.heading }}
          </h1>
          <p class="text-base sm:text-lg text-white/70 leading-relaxed">
            {{ i18n.dict().about.subtitle }}
          </p>
        </div>
        <div class="lg:col-span-6">
          <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[16/10] lg:h-full">
            <app-media-image
              src="/src/assets/images/about_studio_workspace_1795465448383.jpg"
              alt="Synkron Informatics Services Studio"
            />
          </div>
        </div>
      </header>

      <section appReveal class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
        <div class="lg:col-span-4">
          <h2 class="font-display text-2xl sm:text-3xl font-semibold text-white">
            {{ i18n.dict().about.storyHeading }}
          </h2>
        </div>
        <div class="lg:col-span-8 space-y-5 text-base text-white/70 leading-relaxed max-w-3xl">
          <p>{{ i18n.dict().about.storyP1 }}</p>
          <p>{{ i18n.dict().about.storyP2 }}</p>
        </div>
      </section>

      @if (store.homepage()?.whyUs?.[i18n.lang()]?.items; as items) {
        <section class="space-y-8 pt-12 border-t border-white/[0.08]">
          <h2 appReveal class="font-display text-2xl sm:text-3xl font-semibold text-white">
            {{ i18n.dict().about.principlesHeading }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (item of items; track item.title; let i = $index) {
              <div
                appReveal
                [revealDelay]="i * 70"
                appSpotlight
                class="surface-card rounded-2xl p-6 space-y-3 hover:border-white/25"
              >
                <span class="font-mono-nums text-xs text-[#5C9DFF]">0{{ i + 1 }}</span>
                <h3 class="font-display text-lg font-semibold text-white">{{ item.title }}</h3>
                <p class="text-sm text-white/65 leading-relaxed">{{ item.description }}</p>
              </div>
            }
          </div>
        </section>
      }

      <section class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <h2 class="font-display text-2xl font-semibold text-white">
          {{ i18n.dict().about.ctaTitle }}
        </h2>
        <a
          [routerLink]="i18n.link('/start-project')"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
        >
          <span>{{ i18n.dict().about.ctaButton }}</span>
          <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
        </a>
      </section>
    </section>
  `,
})
export class AboutPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().about.eyebrow} — Synkron IS`,
      this.i18n.dict().about.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/about`, this.i18n.lang(), 'about');
  }
}
