import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-start-project-page',
  imports: [ReactiveFormsModule, MatIconModule, Breadcrumbs],
  template: `
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
      <div class="space-y-4">
        <app-breadcrumbs [items]="[{label: i18n.dict().nav.startProject}]" />
        <p class="text-xs font-medium tracking-wide text-[#A879FF]">
          {{ i18n.dict().forms.startEyebrow }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
          {{ i18n.dict().forms.startHeading }}
        </h1>
        <p class="text-base text-white/65 leading-relaxed">
          {{ i18n.dict().forms.startSubtitle }}
        </p>
      </div>

      <form
        [formGroup]="form"
        (ngSubmit)="submit()"
        class="surface-card-elevated rounded-2xl p-7 sm:p-10 space-y-6"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="space-y-1.5">
            <label for="sp-name" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.nameLabel }} *
            </label>
            <input
              id="sp-name"
              type="text"
              formControlName="name"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            />
          </div>
          <div class="space-y-1.5">
            <label for="sp-email" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.emailLabel }} *
            </label>
            <input
              id="sp-email"
              type="email"
              formControlName="email"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="space-y-1.5">
            <label for="sp-phone" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.phoneLabel }}
            </label>
            <input
              id="sp-phone"
              type="tel"
              formControlName="phone"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            />
          </div>
          <div class="space-y-1.5">
            <label for="sp-company" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.companyLabel }}
            </label>
            <input
              id="sp-company"
              type="text"
              formControlName="company"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div class="space-y-1.5">
            <label for="sp-service" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.serviceLabel }} *
            </label>
            <select
              id="sp-service"
              formControlName="serviceType"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            >
              @for (svc of store.services(); track svc.id) {
                <option [value]="svc.translations.en.title">
                  {{ svc.translations[i18n.lang()].title }}
                </option>
              }
              <option value="Digital Product Licensing">
                {{ i18n.lang() === 'fr' ? 'Licence Produit Numérique' : 'Digital Product Licensing' }}
              </option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label for="sp-budget" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.budgetLabel }}
            </label>
            <select
              id="sp-budget"
              formControlName="budget"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            >
              <option value="<$5k">&lt; $5,000</option>
              <option value="$5k-$15k">$5,000 – $15,000</option>
              <option value="$15k-$40k">$15,000 – $40,000</option>
              <option value="$40k+">$40,000+</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label for="sp-timeline" class="block text-xs font-medium text-white/75">
              {{ i18n.dict().forms.timelineLabel }}
            </label>
            <select
              id="sp-timeline"
              formControlName="timeline"
              class="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-[#A879FF]"
            >
              <option value="Immediate (1 month)">
                {{ i18n.lang() === 'fr' ? 'Immédiat (1 mois)' : 'Immediate (1 month)' }}
              </option>
              <option value="1-3 months">
                {{ i18n.lang() === 'fr' ? '1 à 3 mois' : '1–3 months' }}
              </option>
              <option value="3-6 months">
                {{ i18n.lang() === 'fr' ? '3 à 6 mois' : '3–6 months' }}
              </option>
              <option value="Flexible">
                {{ i18n.lang() === 'fr' ? 'Flexible' : 'Flexible' }}
              </option>
            </select>
          </div>
        </div>

        <div class="space-y-1.5">
          <label for="sp-message" class="block text-xs font-medium text-white/75">
            {{ i18n.dict().forms.messageLabel }} *
          </label>
          <textarea
            id="sp-message"
            rows="6"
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
          class="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-accent disabled:opacity-50 cursor-pointer"
        >
          <span>{{ submitting() ? i18n.dict().forms.submitting : i18n.dict().forms.submitProject }}</span>
          <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
        </button>
      </form>
    </section>
  `,
})
export class StartProjectPage implements OnInit {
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
    serviceType: new FormControl('Software Development', {nonNullable: true, validators: [Validators.required]}),
    budget: new FormControl('$5k-$15k', {nonNullable: true}),
    timeline: new FormControl('1-3 months', {nonNullable: true}),
    message: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(10)]}),
  });

  ngOnInit(): void {
    this.store.setSeo(
      `${this.i18n.dict().nav.startProject} — Synkron IS`,
      this.i18n.dict().forms.startSubtitle,
    );
    this.store.trackPageView(`/${this.i18n.lang()}/start-project`, this.i18n.lang(), 'start-project');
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
        kind: 'project',
        name: val.name,
        email: val.email,
        phone: val.phone,
        company: val.company,
        serviceType: val.serviceType,
        budget: val.budget,
        timeline: val.timeline,
        message: val.message,
        language: this.i18n.lang(),
      });
      await this.router.navigateByUrl(this.i18n.link('/thank-you'));
    } catch {
      this.errorMsg.set('Unable to submit request. Please try again.');
    } finally {
      this.submitting.set(false);
    }
  }
}
