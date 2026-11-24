import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-floating-actions',
  imports: [MatIconModule],
  host: {
    '(window:scroll)': 'onScroll()',
  },
  template: `
    <div
      class="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      @if (whatsappHref()) {
        <a
          [href]="whatsappHref()"
          target="_blank"
          rel="noopener noreferrer"
          [attr.aria-label]="i18n.dict().common.whatsappTooltip"
          [title]="i18n.dict().common.whatsappTooltip"
          class="pointer-events-auto inline-flex items-center gap-2 px-4 h-11 rounded-full text-xs font-semibold bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-md shadow-[#25D366]/25 hover:scale-[1.03] transition-all duration-150"
        >
          <svg
            viewBox="0 0 24 24"
            class="w-[19px] h-[19px] shrink-0 fill-current"
            aria-hidden="true"
          >
            <path
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.29.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z"
            />
          </svg>
          <span class="hidden sm:inline whitespace-nowrap">WhatsApp</span>
        </a>
      }

      @if (showBackToTop()) {
        <button
          type="button"
          (click)="scrollToTop()"
          [attr.aria-label]="i18n.dict().common.backToTop"
          [title]="i18n.dict().common.backToTop"
          class="pointer-events-auto liquid-glass-subtle w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:border-white/25 transition-all duration-150 cursor-pointer"
        >
          <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_upward</mat-icon>
        </button>
      }
    </div>
  `,
})
export class FloatingActions {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly showBackToTop = signal<boolean>(false);

  readonly whatsappHref = computed(() => {
    const s = this.store.settings();
    if (!s || !s.whatsappEnabled || !s.whatsappNumber) return '';
    const digits = s.whatsappNumber.replace(/[^0-9]/g, '');
    if (!digits) return '';
    const msg =
      this.i18n.lang() === 'fr' ? s.whatsappMessageFr : s.whatsappMessageEn;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg || '')}`;
  });

  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.showBackToTop.set(window.scrollY > 360);
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  }
}
