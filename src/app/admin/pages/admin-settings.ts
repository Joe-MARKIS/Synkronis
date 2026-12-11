import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {GlobalFaqItem, SiteSettings} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-settings-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-10">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Site Settings & Global FAQs</h1>
          <p class="text-sm text-white/55">Configure brand details, WhatsApp floating button, cookie consent, SEO defaults, and public FAQs.</p>
        </div>
        <button
          type="button"
          (click)="saveAll()"
          [disabled]="saving()"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">save</mat-icon>
          <span>{{ saving() ? 'Saving...' : 'Save Settings & FAQs' }}</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      @if (settings(); as s) {
        <!-- Identity & Contact -->
        <section class="surface-card rounded-2xl p-6 space-y-5">
          <h2 class="font-display text-lg font-semibold text-white">Brand & Direct Contact</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="space-y-1">
              <label for="set-siteName" class="block text-xs text-white/65">Site Name</label>
              <input id="set-siteName" type="text" [value]="s.siteName" (input)="s.siteName = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-shortBrand" class="block text-xs text-white/65">Short Brand Mark</label>
              <input id="set-shortBrand" type="text" [value]="s.shortBrand" (input)="s.shortBrand = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-email" class="block text-xs text-white/65">Contact Email</label>
              <input id="set-email" type="email" [value]="s.contactEmail" (input)="s.contactEmail = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-phone" class="block text-xs text-white/65">Phone</label>
              <input id="set-phone" type="text" [value]="s.phone" (input)="s.phone = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white font-mono-nums" />
            </div>
            <div class="space-y-1">
              <label for="set-address" class="block text-xs text-white/65">Address</label>
              <input id="set-address" type="text" [value]="s.address || ''" (input)="s.address = readValue($event)" placeholder="Kinshasa" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
          </div>
        </section>

        <!-- WhatsApp Floating Button & Cookie Banner -->
        <section class="surface-card rounded-2xl p-6 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <h2 class="font-display text-lg font-semibold text-white">WhatsApp Floating Contact & Compliance</h2>
            <div class="flex items-center gap-6 text-xs">
              <label for="set-wa-enabled" class="inline-flex items-center gap-2 cursor-pointer">
                <input id="set-wa-enabled" type="checkbox" [checked]="s.whatsappEnabled" (change)="s.whatsappEnabled = readChecked($event)" />
                <span>Enable Floating WhatsApp Button</span>
              </label>
              <label for="set-cookie-enabled" class="inline-flex items-center gap-2 cursor-pointer">
                <input id="set-cookie-enabled" type="checkbox" [checked]="s.cookieBannerEnabled" (change)="s.cookieBannerEnabled = readChecked($event)" />
                <span>Show Cookie Consent Banner</span>
              </label>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div class="space-y-1">
              <label for="set-wa-num" class="block text-xs text-white/65">WhatsApp Number (international digits)</label>
              <input id="set-wa-num" type="text" [value]="s.whatsappNumber" (input)="s.whatsappNumber = readValue($event)" placeholder="+33600000000" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white font-mono-nums" />
            </div>
            <div class="space-y-1">
              <label for="set-wa-en" class="block text-xs text-white/65">Pre-filled Message (EN)</label>
              <input id="set-wa-en" type="text" [value]="s.whatsappMessageEn" (input)="s.whatsappMessageEn = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-wa-fr" class="block text-xs text-white/65">Message Pré-rempli (FR)</label>
              <input id="set-wa-fr" type="text" [value]="s.whatsappMessageFr" (input)="s.whatsappMessageFr = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
          </div>
        </section>

        <!-- Social & Default SEO -->
        <section class="surface-card rounded-2xl p-6 space-y-5">
          <h2 class="font-display text-lg font-semibold text-white">Social Links & Default SEO</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="space-y-1">
              <label for="set-li" class="block text-xs text-white/65">LinkedIn URL</label>
              <input id="set-li" type="url" [value]="s.socialLinks.linkedin" (input)="s.socialLinks.linkedin = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-gh" class="block text-xs text-white/65">GitHub URL</label>
              <input id="set-gh" type="url" [value]="s.socialLinks.github" (input)="s.socialLinks.github = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="set-x" class="block text-xs text-white/65">X / Twitter URL</label>
              <input id="set-x" type="url" [value]="s.socialLinks.x" (input)="s.socialLinks.x = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#A879FF]">Default SEO (EN)</p>
              <input type="text" aria-label="Default SEO Title EN" [value]="s.seoDefaultsEn.title" (input)="s.seoDefaultsEn.title = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" aria-label="Default SEO Description EN" [value]="s.seoDefaultsEn.description" (input)="s.seoDefaultsEn.description = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
            </div>
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">SEO par défaut (FR)</p>
              <input type="text" aria-label="Default SEO Title FR" [value]="s.seoDefaultsFr.title" (input)="s.seoDefaultsFr.title = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" aria-label="Default SEO Description FR" [value]="s.seoDefaultsFr.description" (input)="s.seoDefaultsFr.description = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
            </div>
          </div>
        </section>
      }

      <!-- General FAQ Manager -->
      <section class="surface-card rounded-2xl p-6 space-y-5">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-display text-lg font-semibold text-white">General FAQ Items (Home & /faq)</h2>
            <p class="text-xs text-white/50">Bilingual frequently asked questions rendered on the homepage and FAQ route.</p>
          </div>
          <button
            type="button"
            (click)="addFaq()"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-white/15 text-white hover:bg-white/[0.06] cursor-pointer"
          >
            <mat-icon class="!text-[16px]">add</mat-icon>
            <span>Add FAQ</span>
          </button>
        </div>

        <div class="space-y-4">
          @for (faq of faqs(); track faq.id; let idx = $index) {
            <div class="p-4 rounded-xl bg-[#090A0F] border border-white/[0.08] space-y-3">
              <div class="flex items-center justify-between gap-4">
                <input
                  type="text"
                  aria-label="FAQ Category"
                  placeholder="Category (e.g. Delivery, Pricing)"
                  [value]="faq.category"
                  (input)="faq.category = readValue($event)"
                  class="w-48 px-3 py-1.5 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  (click)="removeFaq(idx)"
                  class="text-xs text-rose-400 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <input type="text" aria-label="Question EN" placeholder="Question (EN)" [value]="faq.en.question" (input)="faq.en.question = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
                  <textarea rows="2" aria-label="Answer EN" placeholder="Answer (EN)" [value]="faq.en.answer" (input)="faq.en.answer = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
                </div>
                <div class="space-y-2">
                  <input type="text" aria-label="Question FR" placeholder="Question (FR)" [value]="faq.fr.question" (input)="faq.fr.question = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
                  <textarea rows="2" aria-label="Réponse FR" placeholder="Réponse (FR)" [value]="faq.fr.answer" (input)="faq.fr.answer = readValue($event)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
                </div>
              </div>
            </div>
          }
        </div>
      </section>
    </div>
  `,
})
export class AdminSettingsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly settings = signal<SiteSettings | null>(null);
  readonly faqs = signal<GlobalFaqItem[]>([]);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    const [settingsData, faqsData] = await Promise.all([
      this.api.getConfig<SiteSettings>('settings'),
      this.api.getConfig<{items?: GlobalFaqItem[]}>('faqs'),
    ]);
    this.settings.set(settingsData);
    this.faqs.set(Array.isArray(faqsData.items) ? faqsData.items : []);
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  readChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  addFaq(): void {
    this.faqs.update((list) => [
      ...list,
      {
        id: `faq-${Date.now()}`,
        category: 'General',
        en: {question: '', answer: ''},
        fr: {question: '', answer: ''},
      },
    ]);
  }

  removeFaq(index: number): void {
    this.faqs.update((list) => list.filter((_, i) => i !== index));
  }

  async saveAll(): Promise<void> {
    const s = this.settings();
    if (!s) return;
    this.saving.set(true);
    try {
      await Promise.all([
        this.api.updateConfig('settings', s),
        this.api.updateConfig('faqs', {items: this.faqs()}),
      ]);
      await this.store.loadBootstrap(true);
      this.notice.set('Site settings and global FAQs saved to PostgreSQL.');
    } finally {
      this.saving.set(false);
    }
  }
}
