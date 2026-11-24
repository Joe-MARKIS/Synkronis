import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsArticle, CmsProduct, CmsProject, CmsService} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

interface AuditRow {
  kind: 'service' | 'project' | 'product' | 'article';
  kindLabel: string;
  editRoute: string;
  id: number;
  slug: string;
  titleEn: string;
  titleFr: string;
  publishedEn: boolean;
  publishedFr: boolean;
  missingFields: string[];
  raw: CmsService | CmsProject | CmsProduct | CmsArticle;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-translations-page',
  imports: [RouterLink, MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Languages & Translations Audit</h1>
          <p class="text-sm text-white/55">Monitor English / French localization completeness and toggle per-language visibility.</p>
        </div>
        <button
          type="button"
          (click)="reload()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs border border-white/15 text-white/80 hover:bg-white/[0.06] cursor-pointer"
        >
          <mat-icon class="!text-[16px]">refresh</mat-icon>
          <span>Refresh Audit</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      <!-- Summary KPIs -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="surface-card rounded-xl p-5">
          <p class="text-xs text-white/50">Audited Entries</p>
          <p class="font-display font-mono-nums text-3xl font-semibold text-white mt-2">{{ rows().length }}</p>
        </div>
        <div class="surface-card rounded-xl p-5">
          <p class="text-xs text-white/50">100% Bilingual Complete</p>
          <p class="font-display font-mono-nums text-3xl font-semibold text-emerald-400 mt-2">{{ completeCount() }}</p>
        </div>
        <div class="surface-card rounded-xl p-5">
          <p class="text-xs text-white/50">Missing Fields</p>
          <p class="font-display font-mono-nums text-3xl font-semibold text-amber-400 mt-2">{{ incompleteCount() }}</p>
        </div>
        <div class="surface-card rounded-xl p-5">
          <p class="text-xs text-white/50">Unpublished Variants</p>
          <p class="font-display font-mono-nums text-3xl font-semibold text-[#A879FF] mt-2">{{ unpublishedCount() }}</p>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap items-center gap-2">
        @for (tab of tabs; track tab.key) {
          <button
            type="button"
            (click)="filter.set(tab.key)"
            class="px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
            [class]="filter() === tab.key ? 'bg-white text-[#090A0F] font-semibold' : 'border border-white/10 text-white/70 hover:bg-white/[0.05]'"
          >
            {{ tab.label }}
          </button>
        }
      </div>

      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Module / Slug</th>
              <th class="py-3 px-4 font-medium">English (EN)</th>
              <th class="py-3 px-4 font-medium">Français (FR)</th>
              <th class="py-3 px-4 font-medium">Completeness</th>
              <th class="py-3 px-4 font-medium text-right">Edit</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (row of filtered(); track row.kind + '-' + row.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="text-[11px] text-[#A879FF]">{{ row.kindLabel }}</div>
                  <div class="font-mono-nums text-white/75">{{ row.slug }}</div>
                </td>
                <td class="py-3 px-4">
                  <div class="text-white font-medium">{{ row.titleEn || '— Missing EN Title —' }}</div>
                  <button
                    type="button"
                    (click)="toggleLanguage(row, 'en')"
                    class="mt-1 text-[11px] hover:underline cursor-pointer"
                    [class]="row.publishedEn ? 'text-emerald-400' : 'text-white/40'"
                  >
                    {{ row.publishedEn ? 'EN Published (click to hide)' : 'EN Hidden (click to publish)' }}
                  </button>
                </td>
                <td class="py-3 px-4">
                  <div class="text-white font-medium">{{ row.titleFr || '— Titre FR manquant —' }}</div>
                  <button
                    type="button"
                    (click)="toggleLanguage(row, 'fr')"
                    class="mt-1 text-[11px] hover:underline cursor-pointer"
                    [class]="row.publishedFr ? 'text-[#5C9DFF]' : 'text-white/40'"
                  >
                    {{ row.publishedFr ? 'FR Publié (cliquer pour masquer)' : 'FR Masqué (cliquer pour publier)' }}
                  </button>
                </td>
                <td class="py-3 px-4">
                  @if (row.missingFields.length === 0) {
                    <span class="text-emerald-400">Complete</span>
                  } @else {
                    <span class="text-amber-300">{{ row.missingFields.join(', ') }}</span>
                  }
                </td>
                <td class="py-3 px-4 text-right">
                  <a [routerLink]="row.editRoute" class="text-white/80 hover:text-white underline">
                    Open Editor
                  </a>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminTranslationsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly rows = signal<AuditRow[]>([]);
  readonly filter = signal<string>('all');
  readonly notice = signal<string | null>(null);

  readonly tabs = [
    {key: 'all', label: 'All Content'},
    {key: 'incomplete', label: 'Needs Attention'},
    {key: 'service', label: 'Services'},
    {key: 'project', label: 'Portfolio'},
    {key: 'product', label: 'Digital Products'},
    {key: 'article', label: 'Insights'},
  ];

  readonly completeCount = computed(
    () => this.rows().filter((r) => r.missingFields.length === 0 && r.publishedEn && r.publishedFr).length,
  );
  readonly incompleteCount = computed(
    () => this.rows().filter((r) => r.missingFields.length > 0).length,
  );
  readonly unpublishedCount = computed(
    () => this.rows().filter((r) => !r.publishedEn || !r.publishedFr).length,
  );

  readonly filtered = computed(() => {
    const f = this.filter();
    return this.rows().filter((r) => {
      if (f === 'all') return true;
      if (f === 'incomplete') return r.missingFields.length > 0 || !r.publishedEn || !r.publishedFr;
      return r.kind === f;
    });
  });

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    const [svcs, projs, prods, arts] = await Promise.all([
      this.api.listServices(),
      this.api.listProjects(),
      this.api.listProducts(),
      this.api.listArticles(),
    ]);

    const compiled: AuditRow[] = [];

    for (const s of svcs) {
      const missing: string[] = [];
      if (!s.translations.en.title) missing.push('EN title');
      if (!s.translations.en.summary) missing.push('EN summary');
      if (!s.translations.fr.title) missing.push('FR title');
      if (!s.translations.fr.summary) missing.push('FR summary');
      compiled.push({
        kind: 'service',
        kindLabel: 'Service',
        editRoute: '/admin/services',
        id: s.id,
        slug: s.slug,
        titleEn: s.translations.en.title,
        titleFr: s.translations.fr.title,
        publishedEn: s.publishedEn,
        publishedFr: s.publishedFr,
        missingFields: missing,
        raw: s,
      });
    }

    for (const p of projs) {
      const missing: string[] = [];
      if (!p.translations.en.title) missing.push('EN title');
      if (!p.translations.en.overview) missing.push('EN overview');
      if (!p.translations.fr.title) missing.push('FR title');
      if (!p.translations.fr.overview) missing.push('FR overview');
      compiled.push({
        kind: 'project',
        kindLabel: 'Portfolio Project',
        editRoute: '/admin/portfolio',
        id: p.id,
        slug: p.slug,
        titleEn: p.translations.en.title,
        titleFr: p.translations.fr.title,
        publishedEn: p.publishedEn,
        publishedFr: p.publishedFr,
        missingFields: missing,
        raw: p,
      });
    }

    for (const pr of prods) {
      const missing: string[] = [];
      if (!pr.translations.en.title) missing.push('EN title');
      if (!pr.translations.en.overview) missing.push('EN overview');
      if (!pr.translations.fr.title) missing.push('FR title');
      if (!pr.translations.fr.overview) missing.push('FR overview');
      compiled.push({
        kind: 'product',
        kindLabel: 'Digital Product',
        editRoute: '/admin/products',
        id: pr.id,
        slug: pr.slug,
        titleEn: pr.translations.en.title,
        titleFr: pr.translations.fr.title,
        publishedEn: pr.publishedEn,
        publishedFr: pr.publishedFr,
        missingFields: missing,
        raw: pr,
      });
    }

    for (const a of arts) {
      const missing: string[] = [];
      if (!a.translations.en.title) missing.push('EN title');
      if (!a.translations.en.content) missing.push('EN content');
      if (!a.translations.fr.title) missing.push('FR title');
      if (!a.translations.fr.content) missing.push('FR content');
      compiled.push({
        kind: 'article',
        kindLabel: 'Insight Article',
        editRoute: '/admin/insights',
        id: a.id,
        slug: a.slug,
        titleEn: a.translations.en.title,
        titleFr: a.translations.fr.title,
        publishedEn: a.publishedEn,
        publishedFr: a.publishedFr,
        missingFields: missing,
        raw: a,
      });
    }

    this.rows.set(compiled);
  }

  async toggleLanguage(row: AuditRow, lang: 'en' | 'fr'): Promise<void> {
    const nextEn = lang === 'en' ? !row.publishedEn : row.publishedEn;
    const nextFr = lang === 'fr' ? !row.publishedFr : row.publishedFr;
    if (row.kind === 'service') {
      await this.api.updateService(row.id, {...(row.raw as CmsService), publishedEn: nextEn, publishedFr: nextFr});
    } else if (row.kind === 'project') {
      await this.api.updateProject(row.id, {...(row.raw as CmsProject), publishedEn: nextEn, publishedFr: nextFr});
    } else if (row.kind === 'product') {
      await this.api.updateProduct(row.id, {...(row.raw as CmsProduct), publishedEn: nextEn, publishedFr: nextFr});
    } else {
      await this.api.updateArticle(row.id, {...(row.raw as CmsArticle), publishedEn: nextEn, publishedFr: nextFr});
    }
    this.notice.set(`Updated ${lang.toUpperCase()} publication state for "${row.slug}".`);
    await this.reload();
    await this.store.loadBootstrap(true);
  }
}
