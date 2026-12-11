import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {RevealDirective} from '../../directives/reveal.directive';
import {SpotlightDirective} from '../../directives/spotlight.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, MatIconModule, RevealDirective, SpotlightDirective],
  template: `
    <section
      id="contact-section"
      class="relative overflow-hidden border-t border-white/[0.06] bg-[#070910] py-20 lg:py-28"
    >
      <div
        class="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#A879FF]/14 blur-3xl animate-ambient-drift"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-[#38BDF8]/12 blur-3xl animate-ambient-drift"
      ></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div appReveal class="lg:col-span-5 space-y-6">
            <div class="accent-rule"></div>
            <p class="text-xs font-medium tracking-wide text-[#38BDF8]">
              {{ i18n.dict().forms.homeContactEyebrow }}
            </p>
            <h2
              class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance"
            >
              {{ i18n.dict().forms.homeContactHeading }}
            </h2>
            <p class="text-base text-white/65 leading-relaxed">
              {{ i18n.dict().forms.homeContactSubtitle }}
            </p>

            <div
              appSpotlight
              class="surface-card rounded-2xl p-6 space-y-4 border border-white/[0.09]"
            >
              <div class="flex items-start gap-3.5">
                <div
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A879FF]/15 text-[#A879FF]"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">mail</mat-icon>
                </div>
                <div class="min-w-0">
                  <p class="text-xs text-white/45">{{ i18n.dict().forms.emailLabel }}</p>
                  <a
                    [href]="'mailto:' + (store.settings()?.contactEmail || 'johnbishik01@gmail.com')"
                    class="text-sm font-medium text-white hover:text-[#A879FF] transition-colors break-all"
                  >
                    {{ store.settings()?.contactEmail || 'johnbishik01@gmail.com' }}
                  </a>
                </div>
              </div>

              <div class="flex items-start gap-3.5 pt-3 border-t border-white/[0.06]">
                <div
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5C9DFF]/15 text-[#5C9DFF]"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">call</mat-icon>
                </div>
                <div>
                  <p class="text-xs text-white/45">{{ i18n.lang() === 'fr' ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp' }}</p>
                  <p class="text-sm font-mono-nums font-medium text-white">
                    {{ store.settings()?.phone || '0902067932' }}
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-3.5 pt-3 border-t border-white/[0.06]">
                <div
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#A879FF]/20 to-[#5C9DFF]/20 text-[#C5A6FF]"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">location_on</mat-icon>
                </div>
                <div>
                  <p class="text-xs text-white/45">{{ i18n.lang() === 'fr' ? 'Adresse' : 'Address' }}</p>
                  <p class="text-sm font-medium text-white">
                    {{ store.settings()?.address || 'Kinshasa' }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div appReveal [revealDelay]="100" class="lg:col-span-7">
            <div
              appSpotlight
              spotlightColor="rgba(92, 157, 255, 0.12)"
              class="surface-card-elevated rounded-2xl border border-[#A879FF]/20 overflow-hidden"
            >
              <div
                class="h-[2px] w-full bg-gradient-to-r from-[#A879FF] via-[#5C9DFF] to-[#38BDF8]"
              ></div>

              @if (submitted()) {
                <div class="p-8 sm:p-10 text-center space-y-5">
                  <div
                    class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A879FF]/25 to-[#5C9DFF]/25 text-[#A879FF]"
                  >
                    <mat-icon class="!text-[28px] !w-7 !h-7">check_circle</mat-icon>
                  </div>
                  <div class="space-y-2 max-w-md mx-auto">
                    <h3 class="font-display text-2xl font-semibold text-white">
                      {{ i18n.dict().forms.homeContactSuccessTitle }}
                    </h3>
                    <p class="text-sm text-white/65 leading-relaxed">
                      {{ i18n.dict().forms.homeContactSuccessBody }}
                    </p>
                  </div>
                  <button
                    type="button"
                    (click)="resetForm()"
                    class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium btn-subtle-color cursor-pointer"
                  >
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">refresh</mat-icon>
                    <span>{{ i18n.dict().forms.sendAnother }}</span>
                  </button>
                </div>
              } @else {
                <form [formGroup]="form" (ngSubmit)="submit()" class="p-6 sm:p-9 space-y-5" novalidate>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div class="space-y-1.5">
                      <label for="home-contact-name" class="block text-xs font-medium text-white/80">
                        {{ i18n.dict().forms.nameLabel }} <span class="text-[#A879FF]">*</span>
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        formControlName="name"
                        [placeholder]="i18n.dict().forms.namePlaceholder"
                        class="w-full px-4 py-3 rounded-xl bg-[#090A0F]/90 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A879FF] focus:ring-1 focus:ring-[#5C9DFF]/40 transition-colors"
                      />
                    </div>

                    <div class="space-y-1.5">
                      <label for="home-contact-email" class="block text-xs font-medium text-white/80">
                        {{ i18n.dict().forms.emailLabel }} <span class="text-[#5C9DFF]">*</span>
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        formControlName="email"
                        [placeholder]="i18n.dict().forms.emailPlaceholder"
                        class="w-full px-4 py-3 rounded-xl bg-[#090A0F]/90 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#5C9DFF] focus:ring-1 focus:ring-[#A879FF]/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div class="space-y-1.5">
                    <label for="home-contact-subject" class="block text-xs font-medium text-white/80">
                      {{ i18n.dict().forms.subjectLabel }} <span class="text-[#A879FF]">*</span>
                    </label>
                    <input
                      id="home-contact-subject"
                      type="text"
                      formControlName="subject"
                      [placeholder]="i18n.dict().forms.subjectPlaceholder"
                      class="w-full px-4 py-3 rounded-xl bg-[#090A0F]/90 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A879FF] focus:ring-1 focus:ring-[#5C9DFF]/40 transition-colors"
                    />
                  </div>

                  <div class="space-y-1.5">
                    <label for="home-contact-message" class="block text-xs font-medium text-white/80">
                      {{ i18n.dict().forms.messageLabel }} <span class="text-[#5C9DFF]">*</span>
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows="5"
                      formControlName="message"
                      [placeholder]="i18n.dict().forms.messagePlaceholder"
                      class="w-full px-4 py-3 rounded-xl bg-[#090A0F]/90 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#5C9DFF] focus:ring-1 focus:ring-[#A879FF]/40 transition-colors resize-y"
                    ></textarea>
                  </div>

                  @if (errorMsg()) {
                    <div
                      class="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/25 px-3.5 py-2.5 text-xs text-rose-300"
                    >
                      <mat-icon class="!text-[16px] !w-4 !h-4 shrink-0">error_outline</mat-icon>
                      <span>{{ errorMsg() }}</span>
                    </div>
                  }

                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p class="text-xs text-white/45">
                      {{ store.settings()?.contactEmail || 'johnbishik01@gmail.com' }}
                    </p>
                    <button
                      type="submit"
                      [disabled]="submitting()"
                      class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      <span>{{ submitting() ? i18n.dict().forms.submitting : i18n.dict().forms.submitContact }}</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">send</mat-icon>
                    </button>
                  </div>
                </form>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSection {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);

  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly errorMsg = signal<string | null>(null);

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    subject: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
  });

  async submit(): Promise<void> {
    if (this.form.invalid) {
      if (this.form.controls.email.invalid && this.form.controls.email.value.trim().length > 0) {
        this.errorMsg.set(this.i18n.dict().forms.emailError);
      } else if (
        this.form.controls.name.valid &&
        this.form.controls.email.valid &&
        this.form.controls.subject.valid &&
        this.form.controls.message.invalid
      ) {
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
        name: val.name.trim(),
        email: val.email.trim(),
        subject: val.subject.trim(),
        serviceType: val.subject.trim(),
        message: val.message.trim(),
        language: this.i18n.lang(),
      });
      this.form.reset();
      this.submitted.set(true);
    } catch {
      this.errorMsg.set(this.i18n.dict().forms.submitError);
    } finally {
      this.submitting.set(false);
    }
  }

  resetForm(): void {
    this.submitted.set(false);
    this.errorMsg.set(null);
  }
}
