import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {NavigationEnd, Router, RouterLink, RouterOutlet} from '@angular/router';
import {filter, map} from 'rxjs';
import {CmsStore} from '../core/services/cms-store';
import {I18nService} from '../core/services/i18n';
import {CookieBanner} from '../shared/components/cookie-banner/cookie-banner';
import {FloatingActions} from '../shared/components/floating-actions/floating-actions';
import {Footer} from '../shared/components/footer/footer';
import {Navbar} from '../shared/components/navbar/navbar';
import {SearchModal} from '../shared/components/search-modal/search-modal';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-public-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    MatIconModule,
    Navbar,
    Footer,
    FloatingActions,
    SearchModal,
    CookieBanner,
  ],
  host: {
    '(document:keydown)': 'onGlobalKeydown($event)',
  },
  template: `
    <div class="min-h-screen flex flex-col bg-transparent text-[#F4F5F8]">
      <app-navbar (openSearch)="searchOpen.set(true)" />
      @if (!isHome()) {
        <div class="border-b border-white/[0.06] bg-[#0B0C13]/90 backdrop-blur-md">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <a
              [routerLink]="i18n.link('/')"
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white/85 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#A879FF]/35 transition-all duration-150"
            >
              <mat-icon class="!text-[16px] !w-4 !h-4">arrow_back</mat-icon>
              <span>{{ i18n.dict().common.backToHome }}</span>
            </a>
          </div>
        </div>
      }
      <main class="flex-1">
        <router-outlet />
      </main>
      <app-footer />
      <app-floating-actions />
      <app-cookie-banner />
      <app-search-modal [open]="searchOpen()" (closed)="searchOpen.set(false)" />
    </div>
  `,
})
export class PublicLayout implements OnInit {
  private readonly store = inject(CmsStore);
  private readonly router = inject(Router);
  readonly i18n = inject(I18nService);
  readonly searchOpen = signal(false);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    {initialValue: this.router.url},
  );

  readonly isHome = computed(() => {
    const clean = (this.currentUrl() || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    return clean === '/en' || clean === '/fr' || clean === '/';
  });

  ngOnInit(): void {
    void this.store.loadBootstrap();
  }

  onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchOpen.update((v) => !v);
    }
  }
}
