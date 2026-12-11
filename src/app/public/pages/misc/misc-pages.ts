import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-faq-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs],
  template: `
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
      <div class="space-y-4">
        <app-breadcrumbs [items]="[{label: i18n.dict().footer.faq}]" />
        <p class="text-xs font-medium tracking-wide text-[#5C9DFF]">
          {{ i18n.dict().home.faqEyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          {{ i18n.dict().home.faqHeading }}
        </h1>
      </div>

      <div class="divide-y divide-white/10 border-y border-white/10">
        @for (item of store.faqs(); track item.id) {
          <div class="py-6">
            <button
              type="button"
              (click)="openId.set(openId() === item.id ? null : item.id)"
              class="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                <p class="text-xs text-[#A879FF] mb-1">{{ item.category }}</p>
                <h2 class="font-display text-lg font-medium text-white">
                  {{ item[i18n.lang()].question }}
                </h2>
              </div>
              <mat-icon class="text-white/55 shrink-0">
                {{ openId() === item.id ? 'remove' : 'add' }}
              </mat-icon>
            </button>
            @if (openId() === item.id) {
              <p class="mt-3 text-sm sm:text-base text-white/70 leading-relaxed pr-8">
                {{ item[i18n.lang()].answer }}
              </p>
            }
          </div>
        }
      </div>

      <div class="surface-card rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p class="text-sm text-white/70">{{ i18n.dict().forms.contactSubtitle }}</p>
        <a
          [routerLink]="i18n.link('/contact')"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
        >
          <span>{{ i18n.dict().nav.contact }}</span>
          <mat-icon class="!text-[16px]">arrow_forward</mat-icon>
        </a>
      </div>
    </section>
  `,
})
export class FaqPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  readonly openId = signal<string | null>('faq-1');

  ngOnInit(): void {
    this.store.setSeo('FAQ — Synkron IS', this.i18n.dict().home.faqHeading);
    this.store.trackPageView(`/${this.i18n.lang()}/faq`, this.i18n.lang(), 'faq');
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-legal-page',
  imports: [Breadcrumbs],
  template: `
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-8">
      <app-breadcrumbs [items]="[{label: title()}]" />
      <h1 class="font-display text-4xl font-semibold tracking-tight text-white">
        {{ title() }}
      </h1>
      <div class="space-y-5 text-sm sm:text-base text-white/70 leading-relaxed">
        @if (i18n.lang() === 'fr') {
          <p>
            Ce document présente les engagements de Synkron Informatics Services concernant la gestion des données, la transparence contractuelle et l’utilisation des cookies techniques sur cette plateforme.
          </p>
          <p>
            Les données soumises via nos formulaires de contact et de demande de projet sont traitées exclusivement pour répondre à vos sollicitations commerciales et techniques. Elles ne sont ni cédées ni revendues à des tiers.
          </p>
          <p>
            Pour toute demande relative à vos données personnelles ou aux conditions de prestation, écrivez-nous à {{ store.settings()?.contactEmail || 'johnbishik01@gmail.com' }}.
          </p>
        } @else {
          <p>
            This policy outlines Synkron Informatics Services commitments regarding data stewardship, commercial terms, and strictly necessary technical storage on this platform.
          </p>
          <p>
            Information submitted via contact or project scoping forms is used solely to evaluate and respond to your engineering or product inquiry. Synkron IS never sells or rents client inquiry data to third parties.
          </p>
          <p>
            For questions concerning privacy, terms of engagement, or cookie settings, contact {{ store.settings()?.contactEmail || 'johnbishik01@gmail.com' }}.
          </p>
        }
      </div>
    </section>
  `,
})
export class LegalPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  readonly docKind = signal<'privacy' | 'terms' | 'cookies'>('privacy');

  title(): string {
    const k = this.docKind();
    if (k === 'terms') return this.i18n.dict().footer.terms;
    if (k === 'cookies') return this.i18n.dict().footer.cookies;
    return this.i18n.dict().footer.privacy;
  }

  ngOnInit(): void {
    const kind = this.route.snapshot.data['legalKind'] as 'privacy' | 'terms' | 'cookies' | undefined;
    if (kind) this.docKind.set(kind);
    this.store.setSeo(`${this.title()} — Synkron IS`, this.title());
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-thank-you-page',
  imports: [RouterLink, MatIconModule],
  template: `
    <section class="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <div class="w-14 h-14 rounded-2xl mx-auto bg-gradient-to-br from-[#A879FF]/25 to-[#5C9DFF]/25 border border-white/15 flex items-center justify-center">
        <mat-icon class="text-[#5C9DFF]">check_circle</mat-icon>
      </div>
      <h1 class="font-display text-3xl sm:text-4xl font-semibold text-white">
        {{ i18n.dict().forms.thankYouHeading }}
      </h1>
      <p class="text-base text-white/65 leading-relaxed">
        {{ i18n.dict().forms.thankYouBody }}
      </p>
      <div class="flex flex-wrap items-center justify-center gap-4 pt-4">
        <a
          [routerLink]="i18n.link('/')"
          class="px-6 py-3 rounded-xl text-sm font-semibold btn-accent"
        >
          {{ i18n.dict().forms.backHome }}
        </a>
        <a
          [routerLink]="i18n.link('/portfolio')"
          class="px-6 py-3 rounded-xl text-sm font-medium btn-subtle-color"
        >
          {{ i18n.dict().forms.exploreWork }}
        </a>
      </div>
    </section>
  `,
})
export class ThankYouPage {
  readonly i18n = inject(I18nService);
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found-page',
  imports: [RouterLink, MatIconModule],
  template: `
    <section class="max-w-2xl mx-auto px-4 py-28 text-center space-y-6">
      <p class="font-mono-nums text-sm text-[#A879FF]">404</p>
      <h1 class="font-display text-3xl sm:text-4xl font-semibold text-white">
        {{ i18n.dict().common.notFoundTitle }}
      </h1>
      <p class="text-base text-white/65 leading-relaxed">
        {{ i18n.dict().common.notFoundBody }}
      </p>
      <div class="pt-2">
        <a
          [routerLink]="i18n.link('/')"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent"
        >
          <mat-icon class="!text-[18px]">home</mat-icon>
          <span>{{ i18n.dict().common.notFoundCta }}</span>
        </a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  readonly i18n = inject(I18nService);
}
