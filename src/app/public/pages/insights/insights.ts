import {ChangeDetectionStrategy, Component, computed, inject, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-insights-page',
  imports: [RouterLink, Breadcrumbs, MediaImage],
  template: `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-14">
      <div class="max-w-3xl space-y-4">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.insights}]" />
        <p class="text-xs font-medium tracking-wide text-[#A879FF]">
          {{ i18n.dict().insights.eyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
          {{ i18n.dict().insights.heading }}
        </h1>
        <p class="text-base sm:text-lg text-white/65 leading-relaxed">
          {{ i18n.dict().insights.subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (art of publishedArticles(); track art.id) {
          <a
            [routerLink]="i18n.link('/insights/' + art.slug)"
            class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-white/25 transition-colors"
          >
            <div class="aspect-[16/10] overflow-hidden">
              <app-media-image
                [src]="art.coverImage"
                [alt]="art.translations[i18n.lang()].title"
              />
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <p class="text-xs text-white/50">
                  {{ art.category }} · <span class="font-mono-nums">{{ art.readTimeMinutes }}</span> {{ i18n.dict().insights.minRead }}
                </p>
                <h2 class="font-display text-xl font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                  {{ art.translations[i18n.lang()].title }}
                </h2>
                <p class="text-sm text-white/60 leading-relaxed">
                  {{ art.translations[i18n.lang()].excerpt }}
                </p>
              </div>
              <p class="text-xs text-white/45">{{ art.authorName }} · {{ art.authorRole }}</p>
            </div>
          </a>
        }
      </div>
    </section>
  `,
})
export class InsightsPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);

  readonly publishedArticles = computed(() =>
    this.store
      .articles()
      .filter((a) => (this.i18n.lang() === 'fr' ? a.publishedFr : a.publishedEn)),
  );

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().insights.eyebrow} — Synkron IS`,
      this.i18n.dict().insights.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/insights`, this.i18n.lang(), 'insights');
  }
}
