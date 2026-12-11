import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsProject, ProjectTranslation} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

function emptyProjectTranslation(): ProjectTranslation {
  return {
    title: '',
    shortDesc: '',
    overview: '',
    objective: '',
    challenge: '',
    approach: '',
    solution: '',
    features: [],
    results: [],
    role: 'Full-Cycle Engineering',
    projectType: 'Custom Application',
    seoTitle: '',
    seoDescription: '',
  };
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-portfolio-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Portfolio Management</h1>
          <p class="text-sm text-white/55">Add, edit, duplicate, feature, and publish bilingual case studies.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">add</mat-icon>
          <span>Add Project</span>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Total Projects</p>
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
              {{ item.id ? 'Edit Project: ' + item.slug : 'New Portfolio Project' }}
            </h2>
            <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div class="space-y-1">
              <label for="proj-slug" class="block text-xs text-white/65">Slug</label>
              <input
                id="proj-slug"
                type="text"
                [value]="item.slug"
                (input)="item.slug = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="proj-cat" class="block text-xs text-white/65">Category</label>
              <select
                id="proj-cat"
                [value]="item.category"
                (change)="item.category = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              >
                <option value="Websites">Websites</option>
                <option value="Web Applications">Web Applications</option>
                <option value="Mobile Applications">Mobile Applications</option>
                <option value="Software & Systems">Software &amp; Systems</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Other Projects">Other Projects</option>
              </select>
            </div>
            <div class="space-y-1">
              <label for="proj-period" class="block text-xs text-white/65">Period</label>
              <input
                id="proj-period"
                type="text"
                [value]="item.period"
                (input)="item.period = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="proj-status" class="block text-xs text-white/65">Status</label>
              <select
                id="proj-status"
                [value]="item.status"
                (change)="item.status = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              >
                <option value="Completed">Completed</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="space-y-1">
              <label for="proj-cover" class="block text-xs text-white/65">Cover Image URL</label>
              <input
                id="proj-cover"
                type="text"
                [value]="item.coverImage"
                (input)="item.coverImage = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="proj-external" class="block text-xs text-white/65">Project External URL</label>
              <input
                id="proj-external"
                type="text"
                placeholder="https://..."
                [value]="item.externalUrl"
                (input)="item.externalUrl = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="proj-gallery" class="block text-xs text-white/65">Gallery URLs (comma separated)</label>
              <input
                id="proj-gallery"
                type="text"
                [value]="item.gallery.join(', ')"
                (input)="item.gallery = splitCsv($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="proj-tech" class="block text-xs text-white/65">Technologies (comma separated)</label>
              <input
                id="proj-tech"
                type="text"
                [value]="item.technologies.join(', ')"
                (input)="item.technologies = splitCsv($any($event.target).value)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-6 text-xs">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.featured" (change)="item.featured = $any($event.target).checked" />
              <span>Featured Project</span>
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
              <p class="text-xs font-semibold text-[#A879FF]">English Case Study (EN)</p>
              <input type="text" placeholder="Title EN" [value]="item.translations.en.title" (input)="item.translations.en.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" placeholder="Short Description EN" [value]="item.translations.en.shortDesc" (input)="item.translations.en.shortDesc = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Overview EN" [value]="item.translations.en.overview" (input)="item.translations.en.overview = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Challenge EN" [value]="item.translations.en.challenge" (input)="item.translations.en.challenge = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Approach EN" [value]="item.translations.en.approach" (input)="item.translations.en.approach = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Solution EN" [value]="item.translations.en.solution" (input)="item.translations.en.solution = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Features EN (one per line)" [value]="item.translations.en.features.join('\n')" (input)="item.translations.en.features = splitLines($any($event.target).value)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Results EN (one per line)" [value]="item.translations.en.results.join('\n')" (input)="item.translations.en.results = splitLines($any($event.target).value)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
            </div>

            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">Étude de Cas Français (FR)</p>
              <input type="text" placeholder="Titre FR" [value]="item.translations.fr.title" (input)="item.translations.fr.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
              <textarea rows="2" placeholder="Présentation courte FR" [value]="item.translations.fr.shortDesc" (input)="item.translations.fr.shortDesc = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Contexte général FR" [value]="item.translations.fr.overview" (input)="item.translations.fr.overview = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Le Défi FR" [value]="item.translations.fr.challenge" (input)="item.translations.fr.challenge = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Notre Démarche FR" [value]="item.translations.fr.approach" (input)="item.translations.fr.approach = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="La Solution FR" [value]="item.translations.fr.solution" (input)="item.translations.fr.solution = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Fonctionnalités FR (une par ligne)" [value]="item.translations.fr.features.join('\n')" (input)="item.translations.fr.features = splitLines($any($event.target).value)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              <textarea rows="2" placeholder="Résultats FR (un par ligne)" [value]="item.translations.fr.results.join('\n')" (input)="item.translations.fr.results = splitLines($any($event.target).value)" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button type="button" (click)="save()" [disabled]="saving()" class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer">
              {{ saving() ? 'Saving...' : 'Save Project' }}
            </button>
          </div>
        </div>
      }

      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Project</th>
              <th class="py-3 px-4 font-medium">Category</th>
              <th class="py-3 px-4 font-medium">Featured</th>
              <th class="py-3 px-4 font-medium">EN / FR</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (proj of items(); track proj.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="font-medium text-white">{{ proj.translations.en.title || proj.translations.fr.title || proj.slug }}</div>
                  <div class="text-[11px] text-white/45">{{ proj.period }} · {{ proj.status }}</div>
                </td>
                <td class="py-3 px-4 text-white/65">{{ proj.category }}</td>
                <td class="py-3 px-4">
                  <button
                    type="button"
                    (click)="toggleFeatured(proj)"
                    class="text-xs cursor-pointer"
                    [class.text-[#A879FF]]="proj.featured"
                    [class.text-white/35]="!proj.featured"
                  >
                    {{ proj.featured ? 'Featured' : 'Standard' }}
                  </button>
                </td>
                <td class="py-3 px-4 space-x-2">
                  <span [class.text-[#5C9DFF]]="proj.publishedEn" [class.text-white/35]="!proj.publishedEn">EN</span>
                  <span>/</span>
                  <span [class.text-[#A879FF]]="proj.publishedFr" [class.text-white/35]="!proj.publishedFr">FR</span>
                </td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button type="button" (click)="editing.set(clone(proj))" class="text-white/75 hover:text-white cursor-pointer">Edit</button>
                  <button type="button" (click)="duplicate(proj)" class="text-[#5C9DFF] hover:underline cursor-pointer">Duplicate</button>
                  <button type="button" (click)="remove(proj)" class="text-rose-400 hover:underline cursor-pointer">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminPortfolioPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsProject[]>([]);
  readonly editing = signal<CmsProject | null>(null);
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
    this.items.set(await this.api.listProjects());
  }

  clone(proj: CmsProject): CmsProject {
    return structuredClone(proj);
  }

  openNew(): void {
    this.editing.set({
      id: 0,
      slug: '',
      category: 'Web Applications',
      coverImage: '/src/assets/images/portfolio_enterprise_erp_1795465446844.jpg',
      gallery: [],
      externalUrl: '',
      videoUrl: '',
      technologies: ['Angular', 'PostgreSQL'],
      period: '2026',
      status: 'Completed',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {en: emptyProjectTranslation(), fr: emptyProjectTranslation()},
    });
  }

  async toggleFeatured(proj: CmsProject): Promise<void> {
    const updated = structuredClone(proj);
    updated.featured = !updated.featured;
    await this.api.updateProject(proj.id, updated);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async duplicate(proj: CmsProject): Promise<void> {
    const copy = structuredClone(proj);
    copy.slug = `${proj.slug}-copy-${Date.now().toString().slice(-4)}`;
    copy.translations.en.title = `${proj.translations.en.title || proj.translations.fr.title} (Copy)`;
    copy.publishedEn = false;
    copy.publishedFr = false;
    await this.api.createProject(copy);
    await this.reload();
    await this.store.loadBootstrap(true);
    this.notice.set('Project duplicated as draft.');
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
    if (!item.translations.en.shortDesc && item.translations.fr.shortDesc) {
      item.translations.en.shortDesc = item.translations.fr.shortDesc;
    }
    if (!item.translations.fr.shortDesc && item.translations.en.shortDesc) {
      item.translations.fr.shortDesc = item.translations.en.shortDesc;
    }
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateProject(item.id, item);
        this.notice.set('Project updated.');
      } else {
        await this.api.createProject(item);
        this.notice.set('Project created.');
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } finally {
      this.saving.set(false);
    }
  }

  async remove(proj: CmsProject): Promise<void> {
    await this.api.deleteProject(proj.id);
    this.notice.set(`Deleted project "${proj.translations.en.title || proj.translations.fr.title || proj.slug}".`);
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
