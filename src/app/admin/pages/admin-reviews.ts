import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsClientReview} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-reviews-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div class="space-y-1">
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Client Reviews Management</h1>
          <p class="text-sm text-white/55">
            Add, edit, feature, publish, or moderate bilingual client testimonials synced with the live site.
          </p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer shrink-0"
        >
          <mat-icon class="!text-[16px]">add</mat-icon>
          <span>Add Client Review</span>
        </button>
      </div>

      <!-- Live Count Summary -->
      <div class="grid grid-cols-3 gap-4">
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Total Reviews</p>
          <p class="font-mono-nums text-xl font-semibold text-white">{{ items().length }}</p>
        </div>
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Published</p>
          <p class="font-mono-nums text-xl font-semibold text-[#5C9DFF]">{{ publishedCount() }}</p>
        </div>
        <div class="surface-card rounded-xl p-4 space-y-1">
          <p class="text-xs text-white/50">Average Rating</p>
          <p class="font-mono-nums text-xl font-semibold text-[#A879FF]">{{ averageRating() }} / 5</p>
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
              {{ item.id ? 'Edit Review: ' + item.clientName : 'New Client Review' }}
            </h2>
            <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div class="space-y-1">
              <label for="rev-name" class="block text-xs text-white/65">Client Name</label>
              <input
                id="rev-name"
                type="text"
                [value]="item.clientName"
                (input)="item.clientName = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="rev-company" class="block text-xs text-white/65">Company / Organization</label>
              <input
                id="rev-company"
                type="text"
                [value]="item.company"
                (input)="item.company = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="rev-proj" class="block text-xs text-white/65">Project or Service</label>
              <input
                id="rev-proj"
                type="text"
                [value]="item.projectOrService"
                (input)="item.projectOrService = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="rev-rating" class="block text-xs text-white/65">Rating (1–5)</label>
              <select
                id="rev-rating"
                [value]="item.rating"
                (change)="item.rating = +$any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label for="rev-order" class="block text-xs text-white/65">Sort Order</label>
              <input
                id="rev-order"
                type="number"
                [value]="item.sortOrder"
                (input)="item.sortOrder = +$any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="rev-avatar" class="block text-xs text-white/65">Avatar Image URL (optional)</label>
              <input
                id="rev-avatar"
                type="text"
                placeholder="https://..."
                [value]="item.avatarUrl"
                (input)="item.avatarUrl = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-6 text-xs">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.published" (change)="item.published = $any($event.target).checked" />
              <span>Published</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" [checked]="item.featured" (change)="item.featured = $any($event.target).checked" />
              <span>Featured on Homepage</span>
            </label>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#A879FF]">English Version (EN)</p>
              <input
                type="text"
                placeholder="Role EN (e.g. Managing Director)"
                [value]="item.roleEn"
                (input)="item.roleEn = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <textarea
                rows="3"
                placeholder="Client Testimonial EN"
                [value]="item.quoteEn"
                (input)="item.quoteEn = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
            </div>
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">Version Française (FR)</p>
              <input
                type="text"
                placeholder="Poste FR (ex: Directeur Général)"
                [value]="item.roleFr"
                (input)="item.roleFr = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              />
              <textarea
                rows="3"
                placeholder="Avis Client FR"
                [value]="item.quoteFr"
                (input)="item.quoteFr = $any($event.target).value"
                class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
              ></textarea>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button
              type="button"
              (click)="save()"
              [disabled]="saving()"
              class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
            >
              {{ saving() ? 'Saving...' : 'Save Review' }}
            </button>
          </div>
        </div>
      }

      <div class="surface-card rounded-xl overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Client</th>
              <th class="py-3 px-4 font-medium">Rating</th>
              <th class="py-3 px-4 font-medium">Quote</th>
              <th class="py-3 px-4 font-medium">Status</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (rev of items(); track rev.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="font-medium text-white">{{ rev.clientName }}</div>
                  <div class="text-[11px] text-white/45">{{ rev.company || rev.projectOrService || 'Client' }}</div>
                </td>
                <td class="py-3 px-4 font-mono-nums text-[#A879FF] whitespace-nowrap">
                  {{ rev.rating }} / 5
                </td>
                <td class="py-3 px-4 text-white/65 max-w-md truncate">
                  {{ rev.quoteFr || rev.quoteEn }}
                </td>
                <td class="py-3 px-4 space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    (click)="togglePublished(rev)"
                    class="cursor-pointer font-medium"
                    [class.text-[#5C9DFF]]="rev.published"
                    [class.text-amber-400]="!rev.published"
                  >
                    {{ rev.published ? 'Published' : 'Hidden' }}
                  </button>
                  <button
                    type="button"
                    (click)="toggleFeatured(rev)"
                    class="cursor-pointer"
                    [class.text-[#A879FF]]="rev.featured"
                    [class.text-white/35]="!rev.featured"
                  >
                    {{ rev.featured ? 'Featured' : 'Standard' }}
                  </button>
                </td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button type="button" (click)="editing.set(clone(rev))" class="text-white/75 hover:text-white cursor-pointer">Edit</button>
                  <button type="button" (click)="remove(rev)" class="text-rose-400 hover:underline cursor-pointer">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminReviewsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsClientReview[]>([]);
  readonly editing = signal<CmsClientReview | null>(null);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  readonly publishedCount = computed(() => this.items().filter((r) => r.published).length);
  readonly averageRating = computed(() => {
    const list = this.items();
    if (list.length === 0) return '5.0';
    const sum = list.reduce((acc, r) => acc + (r.rating || 5), 0);
    return (sum / list.length).toFixed(1);
  });

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listReviews());
  }

  clone(rev: CmsClientReview): CmsClientReview {
    return structuredClone(rev);
  }

  openNew(): void {
    this.editing.set({
      id: 0,
      clientName: '',
      company: '',
      roleEn: '',
      roleFr: '',
      projectOrService: '',
      rating: 5,
      quoteEn: '',
      quoteFr: '',
      avatarUrl: '',
      published: true,
      featured: true,
      sortOrder: this.items().length + 1,
    });
  }

  async togglePublished(rev: CmsClientReview): Promise<void> {
    const updated = structuredClone(rev);
    updated.published = !updated.published;
    await this.api.updateReview(rev.id, updated);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async toggleFeatured(rev: CmsClientReview): Promise<void> {
    const updated = structuredClone(rev);
    updated.featured = !updated.featured;
    await this.api.updateReview(rev.id, updated);
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateReview(item.id, item);
        this.notice.set('Client review updated.');
      } else {
        await this.api.createReview(item);
        this.notice.set('Client review created.');
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } finally {
      this.saving.set(false);
    }
  }

  async remove(rev: CmsClientReview): Promise<void> {
    await this.api.deleteReview(rev.id);
    this.notice.set(`Deleted review from "${rev.clientName}".`);
    await this.reload();
    await this.store.loadBootstrap(true);
  }
}
