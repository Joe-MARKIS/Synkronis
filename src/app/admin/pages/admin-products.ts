import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsProduct, ProductTranslation} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

function emptyProductTranslation(): ProductTranslation {
  return {
    title: '',
    tagline: '',
    shortDesc: '',
    overview: '',
    problem: '',
    solution: '',
    features: [],
    targetAudience: [],
    howItWorks: [],
    pricingSummary: '',
    faqs: [],
    seoTitle: '',
    seoDescription: '',
  };
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-products-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Digital Products Management</h1>
          <p class="text-sm text-white/55">Manage independent Synkron IS software products, statuses, pricing, and documentation links.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">add</mat-icon>
          <span>Add Product</span>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Total Products</p>
          <p class="font-mono-nums text-xl font-semibold text-white">{{ items().length }}</p>
        </div>
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Published</p>
          <p class="font-mono-nums text-xl font-semibold text-[#5C9DFF]">{{ publishedCount() }}</p>
        </div>
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Featured (Homepage)</p>
          <p class="font-mono-nums text-xl font-semibold text-[#A879FF]">{{ featuredCount() }}</p>
        </div>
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
              {{ item.id ? 'Edit Product: ' + item.slug : 'New Digital Product' }}
            </h2>
            <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div class="space-y-1">
              <label for="prod-slug" class="block text-xs text-white/65">Slug</label>
              <input id="prod-slug" type="text" [value]="item.slug" (input)="item.slug = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="prod-cat" class="block text-xs text-white/65">Category</label>
              <select id="prod-cat" [value]="item.category" (change)="item.category = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white">
                <option value="Business Software">Business Software</option>
                <option value="Management Systems">Management Systems</option>
                <option value="Productivity Tools">Productivity Tools</option>
                <option value="Web Applications">Web Applications</option>
                <option value="Mobile Applications">Mobile Applications</option>
                <option value="Digital Platforms">Digital Platforms</option>
              </select>
            </div>
            <div class="space-y-1">
              <label for="prod-logo" class="block text-xs text-white/65">Logo Monogram (2-3 chars)</label>
              <input id="prod-logo" type="text" [value]="item.logoText" (input)="item.logoText = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="prod-status" class="block text-xs text-white/65">Availability Status</label>
              <select id="prod-status" [value]="item.status" (change)="item.status = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white">
                <option value="Under Construction">Under Construction</option>
                <option value="Available">Available</option>
                <option value="Beta">Beta</option>
                <option value="Coming Soon">Coming Soon</option>
                <option value="In Development">In Development</option>
                <option value="Discontinued">Discontinued</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="space-y-1">
              <label for="prod-cover" class="block text-xs text-white/65">Cover Image URL</label>
              <input id="prod-cover" type="text" [value]="item.coverImage" (input)="item.coverImage = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="prod-ext" class="block text-xs text-white/65">Product External URL</label>
              <input id="prod-ext" type="text" [value]="item.externalUrl" (input)="item.externalUrl = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
            <div class="space-y-1">
              <label for="prod-docs" class="block text-xs text-white/65">Documentation URL</label>
              <input id="prod-docs" type="text" [value]="item.docsUrl" (input)="item.docsUrl = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-6 text-xs">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.featured" (change)="item.featured = $any($event.target).checked" />
              <span>Featured Product</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.publishedEn" (change)="item.publishedEn = $any($event.target).checked" />
              <span>Published EN</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.publishedFr" (change)="item.publishedFr = $any($event.target).checked" />
              <span>Published FR</span>
            </label>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#A879FF]">English Product Details (EN)</p>
              <input type="text" placeholder="Product Name EN" [value]="item.translations.en.title" (input)="item.translations.en.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <input type="text" placeholder="Tagline EN" [value]="item.translations.en.tagline" (input)="item.translations.en.tagline = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" placeholder="Short Description EN" [value]="item.translations.en.shortDesc" (input)="item.translations.en.shortDesc = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Overview EN" [value]="item.translations.en.overview" (input)="item.translations.en.overview = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Problem EN" [value]="item.translations.en.problem" (input)="item.translations.en.problem = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Solution EN" [value]="item.translations.en.solution" (input)="item.translations.en.solution = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <input type="text" placeholder="Pricing Summary EN" [value]="item.translations.en.pricingSummary" (input)="item.translations.en.pricingSummary = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
            </div>

            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">Détails Produit Français (FR)</p>
              <input type="text" placeholder="Nom du Produit FR" [value]="item.translations.fr.title" (input)="item.translations.fr.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <input type="text" placeholder="Slogan FR" [value]="item.translations.fr.tagline" (input)="item.translations.fr.tagline = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" placeholder="Description courte FR" [value]="item.translations.fr.shortDesc" (input)="item.translations.fr.shortDesc = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Présentation FR" [value]="item.translations.fr.overview" (input)="item.translations.fr.overview = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Problème FR" [value]="item.translations.fr.problem" (input)="item.translations.fr.problem = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Solution FR" [value]="item.translations.fr.solution" (input)="item.translations.fr.solution = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <input type="text" placeholder="Résumé tarifaire FR" [value]="item.translations.fr.pricingSummary" (input)="item.translations.fr.pricingSummary = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button type="button" (click)="save()" [disabled]="saving()" class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer">
              {{ saving() ? 'Saving...' : 'Save Product' }}
            </button>
          </div>
        </div>
      }

      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Product</th>
              <th class="py-3 px-4 font-medium">Category</th>
              <th class="py-3 px-4 font-medium">Stage</th>
              <th class="py-3 px-4 font-medium">Featured</th>
              <th class="py-3 px-4 font-medium">EN / FR</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (prod of items(); track prod.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="font-medium text-white">{{ prod.translations.en.title || prod.translations.fr.title || prod.slug }}</div>
                  <div class="text-[11px] text-white/45">{{ prod.slug }}</div>
                </td>
                <td class="py-3 px-4 text-white/65">{{ prod.category }}</td>
                <td class="py-3 px-4 text-[#5C9DFF]">{{ prod.status }}</td>
                <td class="py-3 px-4">
                  <button
                    type="button"
                    (click)="toggleFeatured(prod)"
                    class="text-xs cursor-pointer"
                    [class.text-[#A879FF]]="prod.featured"
                    [class.text-white/35]="!prod.featured"
                  >
                    {{ prod.featured ? 'Featured' : 'Standard' }}
                  </button>
                </td>
                <td class="py-3 px-4 space-x-2">
                  <span [class.text-[#5C9DFF]]="prod.publishedEn" [class.text-white/35]="!prod.publishedEn">EN</span>
                  <span>/</span>
                  <span [class.text-[#A879FF]]="prod.publishedFr" [class.text-white/35]="!prod.publishedFr">FR</span>
                </td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button type="button" (click)="editing.set(clone(prod))" class="text-white/75 hover:text-white cursor-pointer">Edit</button>
                  <button type="button" (click)="remove(prod)" class="text-rose-400 hover:underline cursor-pointer">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminProductsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsProduct[]>([]);
  readonly editing = signal<CmsProduct | null>(null);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  readonly publishedCount = computed(
    () => this.items().filter((p) => p.publishedEn || p.publishedFr).length,
  );
  readonly featuredCount = computed(
    () => this.items().filter((p) => p.featured).length,
  );

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listProducts());
  }

  clone(prod: CmsProduct): CmsProduct {
    return structuredClone(prod);
  }

  openNew(): void {
    this.editing.set({
      id: 0,
      slug: '',
      category: 'Business Software',
      logoText: 'SY',
      coverImage: '/src/assets/images/product_synkron_pulse_1795465448038.jpg',
      screenshots: [],
      status: 'Available',
      externalUrl: '',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {en: emptyProductTranslation(), fr: emptyProductTranslation()},
    });
  }

  async toggleFeatured(prod: CmsProduct): Promise<void> {
    const updated = structuredClone(prod);
    updated.featured = !updated.featured;
    await this.api.updateProduct(prod.id, updated);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    if (!item.translations.en.title && item.translations.fr.title) {
      item.translations.en.title = item.translations.fr.title;
    }
    if (!item.translations.fr.title && item.translations.en.title) {
      item.translations.fr.title = item.translations.en.title;
    }
    if (!item.translations.en.tagline && item.translations.fr.tagline) {
      item.translations.en.tagline = item.translations.fr.tagline;
    }
    if (!item.translations.fr.tagline && item.translations.en.tagline) {
      item.translations.fr.tagline = item.translations.en.tagline;
    }
    if (!item.translations.en.shortDesc && item.translations.fr.shortDesc) {
      item.translations.en.shortDesc = item.translations.fr.shortDesc;
    }
    if (!item.translations.fr.shortDesc && item.translations.en.shortDesc) {
      item.translations.fr.shortDesc = item.translations.en.shortDesc;
    }
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateProduct(item.id, item);
        this.notice.set('Product updated.');
      } else {
        await this.api.createProduct(item);
        this.notice.set('Product created.');
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } finally {
      this.saving.set(false);
    }
  }

  async remove(prod: CmsProduct): Promise<void> {
    await this.api.deleteProduct(prod.id);
    this.notice.set(`Deleted product "${prod.translations.en.title || prod.translations.fr.title || prod.slug}".`);
    await this.reload();
    await this.store.loadBootstrap(true);
  }
}
