import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsService, ServiceTranslation} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

function emptyTranslation(): ServiceTranslation {
  return {
    title: '',
    tagline: '',
    summary: '',
    whatIs: '',
    problemsSolved: [],
    solutions: [],
    capabilities: [],
    methodology: [],
    faqs: [],
    seoTitle: '',
    seoDescription: '',
  };
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-services-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Services Management</h1>
          <p class="text-sm text-white/55">Manage service offerings, bilingual copy, technologies, and publication state.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">add</mat-icon>
          <span>Create Service</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      @if (editing(); as item) {
        <div class="surface-card-elevated rounded-2xl p-6 space-y-6">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 class="font-display text-lg font-semibold text-white">
              {{ item.id ? 'Edit Service: ' + item.slug : 'New Service' }}
            </h2>
            <button
              type="button"
              (click)="editing.set(null)"
              class="text-xs text-white/60 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div class="space-y-1">
              <label for="svc-slug" class="block text-xs text-white/65">Slug</label>
              <input
                id="svc-slug"
                type="text"
                [value]="item.slug"
                (input)="item.slug = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="svc-cat" class="block text-xs text-white/65">Category</label>
              <input
                id="svc-cat"
                type="text"
                [value]="item.category"
                (input)="item.category = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="svc-icon" class="block text-xs text-white/65">Material Icon</label>
              <input
                id="svc-icon"
                type="text"
                [value]="item.icon"
                (input)="item.icon = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="svc-order" class="block text-xs text-white/65">Sort Order</label>
              <input
                id="svc-order"
                type="number"
                [value]="item.sortOrder"
                (input)="item.sortOrder = +$any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white font-mono-nums"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label for="svc-cover" class="block text-xs text-white/65">Cover Image URL</label>
              <input
                id="svc-cover"
                type="text"
                [value]="item.coverImage"
                (input)="item.coverImage = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="svc-tech" class="block text-xs text-white/65">Technologies (comma separated)</label>
              <input
                id="svc-tech"
                type="text"
                [value]="item.technologies.join(', ')"
                (input)="item.technologies = splitCsv($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-6 text-xs">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                [checked]="item.publishedEn"
                (change)="item.publishedEn = $any($event.target).checked"
              />
              <span>Published EN</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                [checked]="item.publishedFr"
                (change)="item.publishedFr = $any($event.target).checked"
              />
              <span>Published FR</span>
            </label>
          </div>

          <!-- Bilingual Fields -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#A879FF]">English Content (EN)</p>
              <input
                type="text"
                placeholder="Title EN"
                [value]="item.translations.en.title"
                (input)="item.translations.en.title = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Tagline EN"
                [value]="item.translations.en.tagline"
                (input)="item.translations.en.tagline = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <textarea
                rows="2"
                placeholder="Summary EN"
                [value]="item.translations.en.summary"
                (input)="item.translations.en.summary = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="3"
                placeholder="Detailed Overview EN"
                [value]="item.translations.en.whatIs"
                (input)="item.translations.en.whatIs = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="2"
                placeholder="Problems Solved (one per line)"
                [value]="item.translations.en.problemsSolved.join('\n')"
                (input)="item.translations.en.problemsSolved = splitLines($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="2"
                placeholder="Capabilities (one per line)"
                [value]="item.translations.en.capabilities.join('\n')"
                (input)="item.translations.en.capabilities = splitLines($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <input
                type="text"
                placeholder="SEO Meta Title EN"
                [value]="item.translations.en.seoTitle"
                (input)="item.translations.en.seoTitle = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
            </div>

            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">Contenu Français (FR)</p>
              <input
                type="text"
                placeholder="Titre FR"
                [value]="item.translations.fr.title"
                (input)="item.translations.fr.title = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Accroche FR"
                [value]="item.translations.fr.tagline"
                (input)="item.translations.fr.tagline = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <textarea
                rows="2"
                placeholder="Résumé FR"
                [value]="item.translations.fr.summary"
                (input)="item.translations.fr.summary = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="3"
                placeholder="Présentation détaillée FR"
                [value]="item.translations.fr.whatIs"
                (input)="item.translations.fr.whatIs = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="2"
                placeholder="Problèmes résolus (une ligne par élément)"
                [value]="item.translations.fr.problemsSolved.join('\n')"
                (input)="item.translations.fr.problemsSolved = splitLines($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <textarea
                rows="2"
                placeholder="Capacités clés (une ligne par élément)"
                [value]="item.translations.fr.capabilities.join('\n')"
                (input)="item.translations.fr.capabilities = splitLines($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
              <input
                type="text"
                placeholder="SEO Meta Title FR"
                [value]="item.translations.fr.seoTitle"
                (input)="item.translations.fr.seoTitle = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button
              type="button"
              (click)="editing.set(null)"
              class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              (click)="save()"
              [disabled]="saving()"
              class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
            >
              {{ saving() ? 'Saving...' : 'Save Service' }}
            </button>
          </div>
        </div>
      }

      <!-- Table -->
      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Order</th>
              <th class="py-3 px-4 font-medium">Service</th>
              <th class="py-3 px-4 font-medium">Category</th>
              <th class="py-3 px-4 font-medium">EN</th>
              <th class="py-3 px-4 font-medium">FR</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (svc of items(); track svc.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4 font-mono-nums text-white/50">{{ svc.sortOrder }}</td>
                <td class="py-3 px-4">
                  <div class="font-medium text-white">{{ svc.translations.en.title }}</div>
                  <div class="text-[11px] text-white/45">{{ svc.slug }}</div>
                </td>
                <td class="py-3 px-4 text-white/65">{{ svc.category }}</td>
                <td class="py-3 px-4">
                  <button
                    type="button"
                    (click)="togglePublish(svc, 'en')"
                    class="px-2 py-0.5 rounded text-[11px] cursor-pointer"
                    [class.bg-[#5C9DFF]/20]="svc.publishedEn"
                    [class.text-[#5C9DFF]]="svc.publishedEn"
                    [class.bg-white/5]="!svc.publishedEn"
                    [class.text-white/40]="!svc.publishedEn"
                  >
                    {{ svc.publishedEn ? 'Published' : 'Draft' }}
                  </button>
                </td>
                <td class="py-3 px-4">
                  <button
                    type="button"
                    (click)="togglePublish(svc, 'fr')"
                    class="px-2 py-0.5 rounded text-[11px] cursor-pointer"
                    [class.bg-[#A879FF]/20]="svc.publishedFr"
                    [class.text-[#A879FF]]="svc.publishedFr"
                    [class.bg-white/5]="!svc.publishedFr"
                    [class.text-white/40]="!svc.publishedFr"
                  >
                    {{ svc.publishedFr ? 'Publié' : 'Brouillon' }}
                  </button>
                </td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button
                    type="button"
                    (click)="edit(svc)"
                    class="text-white/75 hover:text-white cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    (click)="duplicate(svc)"
                    class="text-[#5C9DFF] hover:underline cursor-pointer"
                  >
                    Duplicate
                  </button>
                  <button
                    type="button"
                    (click)="remove(svc)"
                    class="text-rose-400 hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminServicesPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsService[]>([]);
  readonly editing = signal<CmsService | null>(null);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listServices());
  }

  openNew(): void {
    this.editing.set({
      id: 0,
      slug: '',
      category: 'Engineering',
      icon: 'code',
      coverImage: '/src/assets/images/hero_synkron_architecture_1795465447035.jpg',
      technologies: ['TypeScript', 'PostgreSQL'],
      relatedProjectSlugs: [],
      sortOrder: this.items().length + 1,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {en: emptyTranslation(), fr: emptyTranslation()},
    });
  }

  edit(svc: CmsService): void {
    this.editing.set(structuredClone(svc));
  }

  async duplicate(svc: CmsService): Promise<void> {
    const copy = structuredClone(svc);
    copy.slug = `${svc.slug}-copy-${Date.now().toString().slice(-4)}`;
    copy.translations.en.title = `${svc.translations.en.title} (Copy)`;
    copy.publishedEn = false;
    copy.publishedFr = false;
    await this.api.createService(copy);
    await this.reload();
    this.notice.set('Service duplicated as draft.');
  }

  async togglePublish(svc: CmsService, lang: 'en' | 'fr'): Promise<void> {
    const updated = structuredClone(svc);
    if (lang === 'en') updated.publishedEn = !updated.publishedEn;
    else updated.publishedFr = !updated.publishedFr;
    await this.api.updateService(svc.id, updated);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateService(item.id, item);
        this.notice.set('Service updated.');
      } else {
        await this.api.createService(item);
        this.notice.set('Service created.');
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } finally {
      this.saving.set(false);
    }
  }

  async remove(svc: CmsService): Promise<void> {
    await this.api.deleteService(svc.id);
    this.notice.set(`Deleted service "${svc.translations.en.title}".`);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  splitCsv(val: string): string[] {
    return val
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  splitLines(val: string): string[] {
    return val
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
}
