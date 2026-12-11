import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {RevealDirective} from '../../../shared/directives/reveal.directive';
import {SpotlightDirective} from '../../../shared/directives/spotlight.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, RouterLink, MatIconModule, Breadcrumbs, RevealDirective, SpotlightDirective],
  template: `
    <section class="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div class="pointer-events-none absolute -top-24 -right-16 w-96 h-96 rounded-full bg-[#38BDF8]/10 blur-[130px]"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div appReveal class="lg:col-span-5 space-y-6">
          <app-breadcrumbs [items]="[{label: i18n.dict().nav.contact}]" />
          <p class="text-xs font-medium tracking-wide text-[#38BDF8]">
            {{ i18n.dict().forms.contactEyebrow }}
          </p>
          <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight headline-balance text-gradient-brand">
            {{ i18n.dict().forms.contactHeading }}
          </h1>
          <p class="text-base text-white/70 leading-relaxed">
            {{ i18n.dict().forms.contactSubtitle }}
          </p>

          <div appSpotlight class="surface-card rounded-2xl p-6 space-y-4 text-sm">
            <div>
              <p class="text-xs text-white/45 mb-1">Email</p>
              <a
                [href]="'mailto:' + (store.settings()?.contactEmail || 'johnbishik01@gmail.com')"
                class="text-white hover:text-[#A879FF] transition-colors"
              >
                {{ store.settings()?.contactEmail || 'johnbishik01@gmail.com' }}
              </a>
            </div>
            <div>
              <p class="text-xs text-white/45 mb-1">{{ i18n.lang() === 'fr' ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp' }}</p>
              <p class="font-mono-nums text-white">{{ store.settings()?.phone || '0902067932' }}</p>
            </div>
            <div>
              <p class="text-xs text-white/45 mb-1">{{ i18n.lang() === 'fr' ? 'Adresse' : 'Address' }}</p>
              <p class="text-white">{{ store.settings()?.address || 'Kinshasa' }}</p>
            </div>
            <div class="pt-2 border-t border-white/[0.08]">
              <a
                [routerLink]="i18n.link('/start-project')"
                class="inline-flex items-center gap-1.5 text-xs font-medium text-[#A879FF] hover:text-white transition-colors"
              >
                <span>{{ i18n.dict().nav.startProject }}</span>
                <mat-icon class="!text-[15px]">arrow_forward</mat-icon>
              </a>
            </div>
          </div>
        </div>

        <div appReveal [revealDelay]="90" class="lg:col-span-7">
          <form
            appSpotlight
            spotlightColor="rgba(92, 157, 255, 0.12)"
            [formGroup]="form"
            (ngSubmit)="submit()"
            class="surface-card-elevated rounded-2xl p-7 sm:p-10 space-y-5"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="space-y-1.5">
                <label for="contact-name" class="block text-xs font-medium text-white/75">
                  {{ i18n.dict().forms.nameLabel }} *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  formControlName="name"
                  class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                />
              </div>
              <div class="space-y-1.5">
                <label for="contact-email" class="block text-xs font-medium text-white/75">
                  {{ i18n.dict().forms.emailLabel }} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  formControlName="email"
                  class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="space-y-1.5">
                <label for="contact-phone" class="block text-xs font-medium text-white/75">
                  {{ i18n.dict().forms.phoneLabel }}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  formControlName="phone"
                  class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                />
              </div>
              <div class="space-y-1.5">
                <label for="contact-company" class="block text-xs font-medium text-white/75">
                  {{ i18n.dict().forms.companyLabel }}
                </label>
                <input
                  id="contact-company"
                  type="text"
                  formControlName="company"
                  class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
                />
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="contact-message" class="block text-xs font-medium text-white/75">
                {{ i18n.dict().forms.messageLabel }} *
              </label>
              <textarea
                id="contact-message"
                rows="5"
                formControlName="message"
                class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
              ></textarea>
            </div>

            @if (errorMsg()) {
              <p class="text-xs text-rose-400">{{ errorMsg() }}</p>
            }

            <button
              type="submit"
              [disabled]="submitting()"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent disabled:opacity-50 cursor-pointer"
            >
              <span>{{ submitting() ? i18n.dict().forms.submitting : i18n.dict().forms.submitContact }}</span>
              <mat-icon class="!text-[18px]">send</mat-icon>
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContactPage implements OnInit {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  readonly submitting = signal(false);
  readonly errorMsg = signal<string | null>(null);

  readonly form = new FormGroup({
    name: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    phone: new FormControl('', {nonNullable: true}),
    company: new FormControl('', {nonNullable: true}),
    message: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(10)]}),
  });

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().forms.contactEyebrow} — Synkron IS`,
      this.i18n.dict().forms.contactSubtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/contact`, this.i18n.lang(), 'contact');
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      if (this.form.controls.email.invalid) {
        this.errorMsg.set(this.i18n.dict().forms.emailError);
      } else if (this.form.controls.message.invalid) {
        this.errorMsg.set(this.i18n.dict().forms.messageMinError);
      } else {
        this.errorMsg.set(this.i18n.dict().forms.requiredError);
      }
      return;
    }

    this.submitting.set(true);
    this.errorMsg.set(null);
    try {
      const val = this.form.getRawValue();
      await this.store.submitInquiry({
        kind: 'contact',
        name: val.name,
        email: val.email,
        phone: val.phone,
        company: val.company,
        message: val.message,
        language: this.i18n.lang(),
      });
      await this.router.navigateByUrl(this.i18n.link('/thank-you'));
    } catch {
      this.errorMsg.set('Failed to send message. Please try again.');
    } finally {
      this.submitting.set(false);
    }
  }
}
