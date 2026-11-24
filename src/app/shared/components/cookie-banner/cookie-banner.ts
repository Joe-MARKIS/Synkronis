import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-cookie-banner',
  imports: [RouterLink],
  template: `
    @if (visible() && store.settings()?.cookieBannerEnabled !== false) {
      <aside
        aria-label="Cookie consent"
        class="fixed bottom-5 left-5 z-30 max-w-sm liquid-glass rounded-xl p-4 text-xs text-white/80 space-y-3"
      >
        <p class="leading-relaxed">
          {{ i18n.dict().common.cookieText }}
        </p>
        <div class="flex items-center justify-between gap-3">
          <a
            [routerLink]="i18n.link('/cookie-policy')"
            class="text-[#5C9DFF] hover:underline whitespace-nowrap"
          >
            {{ i18n.dict().common.cookiePolicyLink }}
          </a>
          <button
            type="button"
            (click)="accept()"
            class="px-3 py-1.5 rounded-lg btn-accent font-semibold whitespace-nowrap cursor-pointer"
          >
            {{ i18n.dict().common.cookieAccept }}
          </button>
        </div>
      </aside>
    }
  `,
})
export class CookieBanner implements OnInit {
  readonly i18n = inject(I18nService);
  readonly store = inject(CmsStore);
  private readonly platformId = inject(PLATFORM_ID);

  readonly visible = signal(false);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const ack = localStorage.getItem('synkron_cookie_ack');
      if (!ack) this.visible.set(true);
    } catch {
      this.visible.set(false);
    }
  }

  accept(): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('synkron_cookie_ack', '1');
      } catch {
        // ignore storage restrictions
      }
    }
    this.visible.set(false);
  }
}
