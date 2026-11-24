import {ChangeDetectionStrategy, Component, computed, inject, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-services-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage],
  template: `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-14">
      <div class="max-w-3xl space-y-4">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.services}]" />
        <p class="text-xs font-medium tracking-wide text-[#A879FF]">
          {{ i18n.dict().services.eyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
          {{ i18n.dict().services.heading }}
        </h1>
        <p class="text-base sm:text-lg text-white/65 leading-relaxed">
          {{ i18n.dict().services.subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (svc of publishedServices(); track svc.id; let idx = $index) {
          <a
            [routerLink]="i18n.link('/services/' + svc.slug)"
            class="group surface-card rounded-2xl overflow-hidden flex flex-col hover:border-[#A879FF]/45 transition-all duration-150"
          >
            <div class="aspect-[16/10] overflow-hidden">
              <app-media-image
                [src]="svc.coverImage"
                [alt]="svc.translations[i18n.lang()].title"
                imgClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-3">
                <div class="flex items-center justify-between text-xs text-white/50">
                  <span>0{{ idx + 1 }} · {{ svc.category }}</span>
                  <mat-icon class="!text-[20px] !w-5 !h-5 text-[#5C9DFF]">{{ svc.icon }}</mat-icon>
                </div>
                <h2 class="font-display text-xl font-semibold text-white group-hover:text-[#A879FF] transition-colors">
                  {{ svc.translations[i18n.lang()].title }}
                </h2>
                <p class="text-sm text-white/65 leading-relaxed">
                  {{ svc.translations[i18n.lang()].summary }}
                </p>
              </div>
              <div class="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-white/80">
                <span>{{ i18n.dict().services.learnMore }}</span>
                <mat-icon class="!text-[16px] !w-4 !h-4">arrow_forward</mat-icon>
              </div>
            </div>
          </a>
        }
      </div>

      <div class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="space-y-2">
          <h2 class="font-display text-2xl font-semibold text-white">
            {{ i18n.dict().services.ctaTitle }}
          </h2>
          <p class="text-sm text-white/60">
            {{ i18n.dict().portfolio.ctaSub }}
          </p>
        </div>
        <a
          [routerLink]="i18n.link('/start-project')"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
        >
          <span>{{ i18n.dict().services.ctaButton }}</span>
          <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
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

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().services.eyebrow} — Synkron IS`,
      this.i18n.dict().services.subtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/services`, this.i18n.lang(), 'services');
  }
}
