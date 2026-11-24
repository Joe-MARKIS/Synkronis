import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsMediaAsset} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {MediaImage} from '../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-media-page',
  imports: [MatIconModule, MediaImage],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Media Library</h1>
          <p class="text-sm text-white/55">Manage imagery, bilingual alt text, folder organization, and content usage checks.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">add_photo_alternate</mat-icon>
          <span>Register Media Asset</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      @if (dependencyConflict(); as conflict) {
        <div class="rounded-2xl p-5 bg-amber-500/10 border border-amber-500/30 space-y-3">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <p class="text-sm font-semibold text-amber-300">Asset Currently Referenced</p>
              <p class="text-xs text-white/75">
                "{{ conflict.asset.title }}" is used in: {{ conflict.dependencies.join(', ') }}
              </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button
                type="button"
                (click)="dependencyConflict.set(null)"
                class="px-3 py-1.5 rounded-lg text-xs border border-white/15 text-white/75 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                (click)="forceDelete(conflict.asset)"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 cursor-pointer"
              >
                Delete Anyway
              </button>
            </div>
          </div>
        </div>
      }

      @if (editing(); as item) {
        <div class="surface-card-elevated rounded-2xl p-6 space-y-5">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 class="font-display text-lg font-semibold text-white">
              {{ item.id ? 'Edit Asset Metadata' : 'Register New Media Asset' }}
            </h2>
            <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="space-y-1">
              <label for="media-title" class="block text-xs text-white/65">Title</label>
              <input
                id="media-title"
                type="text"
                [value]="item.title"
                (input)="item.title = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="media-folder" class="block text-xs text-white/65">Folder</label>
              <input
                id="media-folder"
                type="text"
                [value]="item.folder"
                (input)="item.folder = readValue($event)"
                placeholder="hero, portfolio, products, general"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="media-url" class="block text-xs text-white/65">Asset URL</label>
              <input
                id="media-url"
                type="text"
                [value]="item.url"
                (input)="item.url = readValue($event)"
                placeholder="/src/assets/images/..."
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label for="media-alt-en" class="block text-xs text-white/65">Alt Text (EN)</label>
              <input
                id="media-alt-en"
                type="text"
                [value]="item.altEn"
                (input)="item.altEn = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="media-alt-fr" class="block text-xs text-white/65">Texte Alternatif (FR)</label>
              <input
                id="media-alt-fr"
                type="text"
                [value]="item.altFr"
                (input)="item.altFr = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button type="button" (click)="save()" [disabled]="saving()" class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer">
              {{ saving() ? 'Saving...' : 'Save Asset' }}
            </button>
          </div>
        </div>
      }

      <!-- Filters -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2">
          @for (folder of folders(); track folder) {
            <button
              type="button"
              (click)="activeFolder.set(folder)"
              class="px-3 py-1.5 rounded-lg text-xs capitalize transition-colors cursor-pointer"
              [class]="activeFolder() === folder ? 'bg-white text-[#090A0F] font-semibold' : 'border border-white/10 text-white/70 hover:bg-white/[0.05]'"
            >
              {{ folder }}
            </button>
          }
        </div>
        <div class="relative w-full sm:w-64">
          <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 !text-[16px] text-white/40">search</mat-icon>
          <input
            type="search"
            aria-label="Search media assets"
            placeholder="Search title or URL..."
            [value]="search()"
            (input)="search.set(readValue($event))"
            class="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D0E14] border border-white/10 text-xs text-white"
          />
        </div>
      </div>

      <!-- Asset Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        @for (asset of filtered(); track asset.id) {
          <div class="surface-card rounded-2xl overflow-hidden flex flex-col justify-between">
            <div>
              <div class="aspect-video w-full border-b border-white/[0.06]">
                <app-media-image [src]="asset.url" [alt]="asset.altEn || asset.title" />
              </div>
              <div class="p-4 space-y-2">
                <div class="flex items-center justify-between gap-2 text-[11px] text-white/45">
                  <span class="capitalize text-[#A879FF]">{{ asset.folder }}</span>
                  <span class="font-mono-nums">{{ asset.sizeLabel }}</span>
                </div>
                <h3 class="font-display text-sm font-semibold text-white truncate">{{ asset.title }}</h3>
                <p class="text-[11px] text-white/45 truncate font-mono-nums">{{ asset.url }}</p>
                <p class="text-[11px] text-white/60">
                  @if (asset.usedIn && asset.usedIn.length > 0) {
                    Used in: {{ asset.usedIn.join(' · ') }}
                  } @else {
                    Unreferenced
                  }
                </p>
              </div>
            </div>
            <div class="px-4 py-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <button type="button" (click)="copyUrl(asset.url)" class="text-white/65 hover:text-white cursor-pointer">
                Copy URL
              </button>
              <div class="flex items-center gap-3">
                <button type="button" (click)="editing.set(clone(asset))" class="text-white/80 hover:text-white cursor-pointer">
                  Edit
                </button>
                <button type="button" (click)="remove(asset)" class="text-rose-400 hover:underline cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class AdminMediaPage implements OnInit {
  private readonly api = inject(AdminApiService);

  readonly items = signal<CmsMediaAsset[]>([]);
  readonly editing = signal<CmsMediaAsset | null>(null);
  readonly activeFolder = signal('all');
  readonly search = signal('');
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);
  readonly dependencyConflict = signal<{asset: CmsMediaAsset; dependencies: string[]} | null>(null);

  readonly folders = computed(() => {
    const set = new Set<string>(['all']);
    for (const m of this.items()) {
      if (m.folder) set.add(m.folder);
    }
    return Array.from(set);
  });

  readonly filtered = computed(() => {
    const folder = this.activeFolder();
    const q = this.search().trim().toLowerCase();
    return this.items().filter((asset) => {
      if (folder !== 'all' && asset.folder !== folder) return false;
      if (!q) return true;
      return (
        asset.title.toLowerCase().includes(q) ||
        asset.url.toLowerCase().includes(q) ||
        asset.altEn.toLowerCase().includes(q)
      );
    });
  });

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listMedia());
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  clone(asset: CmsMediaAsset): CmsMediaAsset {
    return structuredClone(asset);
  }

  openNew(): void {
    this.editing.set({
      id: 0,
      title: '',
      url: '',
      folder: 'general',
      mimeType: 'image/jpeg',
      sizeLabel: 'Registered URL',
      altEn: '',
      altFr: '',
      createdAt: new Date().toISOString(),
    });
  }

  async copyUrl(url: string): Promise<void> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      this.notice.set(`Copied URL: ${url}`);
    }
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    this.saving.set(true);
    try {
      if (item.id > 0) {
        await this.api.updateMedia(item.id, item);
        this.notice.set(`Updated media "${item.title}".`);
      } else {
        await this.api.createMedia(item);
        this.notice.set(`Registered media "${item.title}".`);
      }
      this.editing.set(null);
      await this.reload();
    } finally {
      this.saving.set(false);
    }
  }

  async remove(asset: CmsMediaAsset): Promise<void> {
    try {
      await this.api.deleteMedia(asset.id, false);
      this.notice.set(`Deleted media "${asset.title}".`);
      await this.reload();
    } catch (err) {
      if (err instanceof HttpErrorResponse && err.status === 409) {
        const deps = (err.error as {dependencies?: string[]})?.dependencies || [];
        this.dependencyConflict.set({asset, dependencies: deps});
      }
    }
  }

  async forceDelete(asset: CmsMediaAsset): Promise<void> {
    await this.api.deleteMedia(asset.id, true);
    this.dependencyConflict.set(null);
    this.notice.set(`Deleted media "${asset.title}".`);
    await this.reload();
  }
}
