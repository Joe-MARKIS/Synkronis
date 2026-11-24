import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {SearchResponse} from '../../../core/models/cms.models';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-search-modal',
  imports: [ReactiveFormsModule, MatIconModule],
  host: {
    '(document:keydown.escape)': 'onEsc()',
  },
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        <button
          type="button"
          aria-label="Close search"
          (click)="closed.emit()"
          class="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-default"
        ></button>
        <div
          role="dialog"
          aria-modal="true"
          class="relative z-10 liquid-glass w-full max-w-2xl rounded-2xl overflow-hidden"
        >
          <div class="flex items-center gap-3 px-5 py-4 border-b border-white/10">
            <mat-icon class="text-white/50">search</mat-icon>
            <input
              #searchInput
              type="text"
              aria-label="Global search"
              [formControl]="queryControl"
              (input)="onSearchInput()"
              [placeholder]="i18n.dict().nav.searchPlaceholder"
              class="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="button"
              (click)="closed.emit()"
              class="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <mat-icon class="!text-[18px]">close</mat-icon>
            </button>
          </div>

          <div class="max-h-[60vh] overflow-y-auto p-4 space-y-5">
            @if (loading()) {
              <p class="text-xs text-white/50 px-2 py-4">{{ i18n.dict().common.loading }}</p>
            } @else if (results()) {
              @if (
                results()!.services.length === 0 &&
                results()!.projects.length === 0 &&
                results()!.products.length === 0 &&
                results()!.articles.length === 0
              ) {
                <p class="text-sm text-white/55 px-2 py-6 text-center">
                  {{ i18n.dict().common.noResults }}
                </p>
              }

              @if (results()!.services.length > 0) {
                <div>
                  <h4 class="text-xs font-medium text-white/45 px-2 mb-2">
                    {{ i18n.dict().nav.services }}
                  </h4>
                  <div class="space-y-1">
                    @for (item of results()!.services; track item.slug) {
                      <button
                        type="button"
                        (click)="go('/services/' + item.slug)"
                        class="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div class="min-w-0">
                          <div class="text-sm font-medium text-white truncate">{{ item.title }}</div>
                          <div class="text-xs text-white/50 truncate">{{ item.subtitle }}</div>
                        </div>
                        <mat-icon class="!text-[16px] text-white/40 shrink-0">arrow_forward</mat-icon>
                      </button>
                    }
                  </div>
                </div>
              }

              @if (results()!.projects.length > 0) {
                <div>
                  <h4 class="text-xs font-medium text-white/45 px-2 mb-2">
                    {{ i18n.dict().nav.portfolio }}
                  </h4>
                  <div class="space-y-1">
                    @for (item of results()!.projects; track item.slug) {
                      <button
                        type="button"
                        (click)="go('/portfolio/' + item.slug)"
                        class="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div class="min-w-0">
                          <div class="text-sm font-medium text-white truncate">{{ item.title }}</div>
                          <div class="text-xs text-white/50 truncate">{{ item.category }} · {{ item.subtitle }}</div>
                        </div>
                        <mat-icon class="!text-[16px] text-white/40 shrink-0">arrow_forward</mat-icon>
                      </button>
                    }
                  </div>
                </div>
              }

              @if (results()!.products.length > 0) {
                <div>
                  <h4 class="text-xs font-medium text-white/45 px-2 mb-2">
                    {{ i18n.dict().nav.products }}
                  </h4>
                  <div class="space-y-1">
                    @for (item of results()!.products; track item.slug) {
                      <button
                        type="button"
                        (click)="go('/digital-products/' + item.slug)"
                        class="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div class="min-w-0">
                          <div class="text-sm font-medium text-white truncate">{{ item.title }}</div>
                          <div class="text-xs text-white/50 truncate">{{ item.subtitle }}</div>
                        </div>
                        <mat-icon class="!text-[16px] text-white/40 shrink-0">arrow_forward</mat-icon>
                      </button>
                    }
                  </div>
                </div>
              }

              @if (results()!.articles.length > 0) {
                <div>
                  <h4 class="text-xs font-medium text-white/45 px-2 mb-2">
                    {{ i18n.dict().nav.insights }}
                  </h4>
                  <div class="space-y-1">
                    @for (item of results()!.articles; track item.slug) {
                      <button
                        type="button"
                        (click)="go('/insights/' + item.slug)"
                        class="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div class="min-w-0">
                          <div class="text-sm font-medium text-white truncate">{{ item.title }}</div>
                          <div class="text-xs text-white/50 truncate">{{ item.subtitle }}</div>
                        </div>
                        <mat-icon class="!text-[16px] text-white/40 shrink-0">arrow_forward</mat-icon>
                      </button>
                    }
                  </div>
                </div>
              }
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class SearchModal {
  readonly open = input<boolean>(false);
  readonly closed = output<void>();
  readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  readonly i18n = inject(I18nService);
  private readonly store = inject(CmsStore);
  private readonly router = inject(Router);

  readonly queryControl = new FormControl('', {nonNullable: true});
  readonly loading = signal(false);
  readonly results = signal<SearchResponse | null>(null);
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      if (this.open()) {
        setTimeout(() => this.searchInput()?.nativeElement.focus(), 10);
      }
    });
  }

  onEsc(): void {
    if (this.open()) this.closed.emit();
  }

  onSearchInput(): void {
    const q = this.queryControl.value.trim();
    if (this.timer) clearTimeout(this.timer);
    if (q.length < 2) {
      this.results.set(null);
      return;
    }
    this.loading.set(true);
    this.timer = setTimeout(async () => {
      try {
        const res = await this.store.search(q, this.i18n.lang());
        this.results.set(res);
      } finally {
        this.loading.set(false);
      }
    }, 180);
  }

  go(subPath: string): void {
    this.closed.emit();
    this.router.navigateByUrl(this.i18n.link(subPath));
  }
}
