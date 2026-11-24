import {DatePipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsArticle} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-insights-page',
  imports: [MatIconModule, DatePipe],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Insights / Blog Management</h1>
          <p class="text-sm text-white/55">Compose bilingual articles, schedule drafts, and preview rendered prose.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">edit_square</mat-icon>
          <span>Write Article</span>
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
              {{ item.id ? 'Edit Article: ' + item.slug : 'New Article' }}
            </h2>
            <div class="flex items-center gap-3">
              <button
                type="button"
                (click)="previewMode.set(!previewMode())"
                class="px-3 py-1.5 rounded-lg text-xs border border-white/15 text-white/80 hover:bg-white/[0.06] cursor-pointer"
              >
                {{ previewMode() ? 'Back to Editor' : 'Live Preview' }}
              </button>
              <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
                Cancel
              </button>
            </div>
          </div>

          @if (previewMode()) {
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 rounded-xl bg-[#090A0F] border border-white/10">
              <div class="space-y-4">
                <p class="text-xs text-[#A879FF]">English Preview</p>
                <h3 class="font-display text-2xl font-semibold text-white">{{ item.translations.en.title }}</h3>
                <p class="text-sm text-white/65">{{ item.translations.en.excerpt }}</p>
                <div class="text-sm text-white/80 whitespace-pre-line leading-relaxed pt-2 border-t border-white/10">
                  {{ item.translations.en.content }}
                </div>
              </div>
              <div class="space-y-4">
                <p class="text-xs text-[#5C9DFF]">Aperçu Français</p>
                <h3 class="font-display text-2xl font-semibold text-white">{{ item.translations.fr.title }}</h3>
                <p class="text-sm text-white/65">{{ item.translations.fr.excerpt }}</p>
                <div class="text-sm text-white/80 whitespace-pre-line leading-relaxed pt-2 border-t border-white/10">
                  {{ item.translations.fr.content }}
                </div>
              </div>
            </div>
          } @else {
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div class="space-y-1">
                <label for="art-slug" class="block text-xs text-white/65">Slug</label>
                <input id="art-slug" type="text" [value]="item.slug" (input)="item.slug = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
              </div>
              <div class="space-y-1">
                <label for="art-cat" class="block text-xs text-white/65">Category</label>
                <input id="art-cat" type="text" [value]="item.category" (input)="item.category = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
              </div>
              <div class="space-y-1">
                <label for="art-author" class="block text-xs text-white/65">Author</label>
                <input id="art-author" type="text" [value]="item.authorName" (input)="item.authorName = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
              </div>
              <div class="space-y-1">
                <label for="art-status" class="block text-xs text-white/65">Status</label>
                <select id="art-status" [value]="item.status" (change)="item.status = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label for="art-cover" class="block text-xs text-white/65">Cover Image URL</label>
                <input id="art-cover" type="text" [value]="item.coverImage" (input)="item.coverImage = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white" />
              </div>
              <div class="space-y-1">
                <label for="art-readtime" class="block text-xs text-white/65">Read Time (minutes)</label>
                <input id="art-readtime" type="number" [value]="item.readTimeMinutes" (input)="item.readTimeMinutes = +$any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white font-mono-nums" />
              </div>
            </div>

            <div class="flex items-center gap-6 text-xs">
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
                <p class="text-xs font-semibold text-[#A879FF]">English Article (EN)</p>
                <input type="text" placeholder="Title EN" [value]="item.translations.en.title" (input)="item.translations.en.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
                <textarea rows="2" placeholder="Excerpt EN" [value]="item.translations.en.excerpt" (input)="item.translations.en.excerpt = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
                <textarea rows="8" placeholder="Body prose EN (separate paragraphs with blank line)" [value]="item.translations.en.content" (input)="item.translations.en.content = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              </div>
              <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
                <p class="text-xs font-semibold text-[#5C9DFF]">Article Français (FR)</p>
                <input type="text" placeholder="Titre FR" [value]="item.translations.fr.title" (input)="item.translations.fr.title = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white" />
                <textarea rows="2" placeholder="Extrait FR" [value]="item.translations.fr.excerpt" (input)="item.translations.fr.excerpt = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
                <textarea rows="8" placeholder="Contenu FR (séparez les paragraphes par une ligne vide)" [value]="item.translations.fr.content" (input)="item.translations.fr.content = $any($event.target).value" class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"></textarea>
              </div>
            </div>
          }

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button type="button" (click)="save()" [disabled]="saving()" class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer">
              {{ saving() ? 'Saving...' : 'Save Article' }}
            </button>
          </div>
        </div>
      }

      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Article</th>
              <th class="py-3 px-4 font-medium">Category</th>
              <th class="py-3 px-4 font-medium">Status</th>
              <th class="py-3 px-4 font-medium">Published</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (art of items(); track art.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="font-medium text-white">{{ art.translations.en.title }}</div>
                  <div class="text-[11px] text-white/45">{{ art.authorName }} · {{ art.readTimeMinutes }} min</div>
                </td>
                <td class="py-3 px-4 text-white/65">{{ art.category }}</td>
                <td class="py-3 px-4 capitalize text-[#5C9DFF]">{{ art.status }}</td>
                <td class="py-3 px-4 font-mono-nums text-white/55">{{ art.publishedAt | date: 'mediumDate' }}</td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button type="button" (click)="editing.set(clone(art)); previewMode.set(false)" class="text-white/75 hover:text-white cursor-pointer">Edit</button>
                  <button type="button" (click)="remove(art)" class="text-rose-400 hover:underline cursor-pointer">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminInsightsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsArticle[]>([]);
  readonly editing = signal<CmsArticle | null>(null);
  readonly previewMode = signal(false);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listArticles());
  }

  clone(art: CmsArticle): CmsArticle {
    return structuredClone(art);
  }

  openNew(): void {
    this.previewMode.set(false);
    this.editing.set({
      id: 0,
      slug: '',
      category: 'Engineering',
      authorName: 'Synkron Editorial',
      authorRole: 'Engineering',
      coverImage: '/src/assets/images/hero_synkron_architecture_1795465447035.jpg',
      readTimeMinutes: 5,
      status: 'published',
      publishedAt: new Date().toISOString(),
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {title: '', excerpt: '', content: '', seoTitle: '', seoDescription: ''},
        fr: {title: '', excerpt: '', content: '', seoTitle: '', seoDescription: ''},
      },
    });
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateArticle(item.id, item);
        this.notice.set('Article updated.');
      } else {
        await this.api.createArticle(item);
        this.notice.set('Article created.');
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } finally {
      this.saving.set(false);
    }
  }

  async remove(art: CmsArticle): Promise<void> {
    await this.api.deleteArticle(art.id);
    this.notice.set(`Deleted article "${art.translations.en.title}".`);
    await this.reload();
    await this.store.loadBootstrap(true);
  }
}
