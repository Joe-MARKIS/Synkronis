import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-footer',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule],
  template: `
    <footer class="border-t border-white/[0.08] bg-[#090A0F] text-white/70">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <!-- Column 1: Brand & Newsletter -->
          <div class="space-y-4">
            <a
              [routerLink]="i18n.link('/')"
              class="inline-flex items-center gap-2.5 text-white font-display font-semibold tracking-tight text-base"
            >
              <span
                class="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A879FF] to-[#5C9DFF] flex items-center justify-center text-[#090A0F] font-bold text-xs"
                aria-hidden="true"
              >
                S
              </span>
              <span>{{ store.settings()?.siteName || 'Synkron Informatics Services' }}</span>
            </a>
            <p class="text-sm leading-relaxed text-white/55">
              {{
                i18n.lang() === 'fr'
                  ? 'Ingénierie logicielle sur mesure, plateformes web & mobiles, intégration de systèmes et produits numériques.'
                  : 'Custom software engineering, web & mobile platforms, systems integration, and modular digital products.'
              }}
            </p>
            <form (submit)="onSubscribe($event)" class="pt-2 space-y-2">
              <label for="footer-newsletter-email" class="block text-xs font-medium text-white/75">
                {{ i18n.dict().footer.newsletterTitle }}
              </label>
              <div class="flex items-center gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  [formControl]="emailControl"
                  [placeholder]="i18n.dict().footer.newsletterPlaceholder"
                  class="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg bg-[#12131B] border border-white/10 text-white placeholder:text-white/35 focus:outline-none focus:border-[#A879FF]"
                />
                <button
                  type="submit"
                  [disabled]="subscribing()"
                  class="px-3 py-2 text-xs font-medium rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {{ i18n.dict().footer.newsletterButton }}
                </button>
              </div>
              @if (subscribed()) {
                <p class="text-xs text-[#5C9DFF]">{{ i18n.dict().footer.newsletterDone }}</p>
              }
            </form>
          </div>

          <!-- Column 2: Explore -->
          <div>
            <h3 class="text-sm font-semibold text-white mb-4">
              {{ i18n.dict().footer.explore }}
            </h3>
            <ul class="space-y-2.5 text-sm">
              <li>
                <a [routerLink]="i18n.link('/')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.home }}
                </a>
              </li>
              <li>
                <a [routerLink]="i18n.link('/about')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.about }}
                </a>
              </li>
              <li>
                <a [routerLink]="i18n.link('/services')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.services }}
                </a>
              </li>
              <li>
                <a [routerLink]="i18n.link('/portfolio')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.portfolio }}
                </a>
              </li>
              <li>
                <a
                  [routerLink]="i18n.link('/digital-products')"
                  class="hover:text-white transition-colors"
                >
                  {{ i18n.dict().nav.products }}
                </a>
              </li>
              <li>
                <a [routerLink]="i18n.link('/insights')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.insights }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Column 3: Services -->
          <div>
            <h3 class="text-sm font-semibold text-white mb-4">
              {{ i18n.dict().footer.services }}
            </h3>
            <ul class="space-y-2.5 text-sm">
              @for (svc of store.services().slice(0, 6); track svc.id) {
                <li>
                  <a
                    [routerLink]="i18n.link('/services/' + svc.slug)"
                    class="hover:text-white transition-colors"
                  >
                    {{ svc.translations[i18n.lang()].title }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Column 4: Contact -->
          <div>
            <h3 class="text-sm font-semibold text-white mb-4">
              {{ i18n.dict().footer.contact }}
            </h3>
            <ul class="space-y-2.5 text-sm">
              <li>
                <a
                  [href]="'mailto:' + (store.settings()?.contactEmail || 'contact@synkronis.com')"
                  class="hover:text-white transition-colors"
                >
                  {{ store.settings()?.contactEmail || 'contact@synkronis.com' }}
                </a>
              </li>
              @if (store.settings()?.phone) {
                <li class="font-mono-nums text-white/60">{{ store.settings()?.phone }}</li>
              }
              <li>
                <a [routerLink]="i18n.link('/contact')" class="hover:text-white transition-colors">
                  {{ i18n.dict().nav.contact }}
                </a>
              </li>
              <li>
                <a
                  [routerLink]="i18n.link('/start-project')"
                  class="inline-flex items-center gap-1 text-[#A879FF] hover:text-white transition-colors font-medium"
                >
                  <span>{{ i18n.dict().nav.startProject }}</span>
                  <mat-icon class="!text-[15px] !w-4 !h-4">arrow_outward</mat-icon>
                </a>
              </li>
              <li>
                <a [routerLink]="i18n.link('/faq')" class="hover:text-white transition-colors">
                  {{ i18n.dict().footer.faq }}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div
          class="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45"
        >
          <p>© {{ currentYear }} {{ i18n.dict().footer.copyright }}</p>
          <div class="flex flex-wrap items-center gap-5">
            <a [routerLink]="i18n.link('/privacy-policy')" class="hover:text-white transition-colors">
              {{ i18n.dict().footer.privacy }}
            </a>
            <a [routerLink]="i18n.link('/terms')" class="hover:text-white transition-colors">
              {{ i18n.dict().footer.terms }}
            </a>
            <a [routerLink]="i18n.link('/cookie-policy')" class="hover:text-white transition-colors">
              {{ i18n.dict().footer.cookies }}
            </a>
            <a routerLink="/admin" class="hover:text-white transition-colors">
              {{ i18n.dict().footer.adminLink }}
            </a>
            <div class="flex items-center gap-2 text-white/65">
              <button
                type="button"
                (click)="i18n.switchLanguage('en')"
                class="hover:text-white cursor-pointer"
                [class.text-white]="i18n.lang() === 'en'"
                [class.font-semibold]="i18n.lang() === 'en'"
              >
                English
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                (click)="i18n.switchLanguage('fr')"
                class="hover:text-white cursor-pointer"
                [class.text-white]="i18n.lang() === 'fr'"
                [class.font-semibold]="i18n.lang() === 'fr'"
              >
                Français
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly i18n = inject(I18nService);
  readonly store = inject(CmsStore);

  readonly emailControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  readonly subscribing = signal(false);
  readonly subscribed = signal(false);
  readonly currentYear = 2026;

  async onSubscribe(event: Event): Promise<void> {
    event.preventDefault();
    if (this.emailControl.invalid) return;
    this.subscribing.set(true);
    try {
      await this.store.subscribeNewsletter(this.emailControl.value, this.i18n.lang());
      this.subscribed.set(true);
      this.emailControl.reset();
    } finally {
      this.subscribing.set(false);
    }
  }
}
