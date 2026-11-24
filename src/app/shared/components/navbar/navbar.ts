import {isPlatformBrowser} from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <header [class]="headerClass()">
      <div
        class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3 xl:gap-6"
      >
        <!-- Zone 1: Brand Wordmark -->
        <a
          [routerLink]="i18n.link('/')"
          (click)="mobileOpen.set(false)"
          class="flex items-center gap-2 text-white font-display font-semibold tracking-tight text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A879FF] rounded-md"
        >
          <span
            class="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A879FF] to-[#5C9DFF] flex items-center justify-center text-[#090A0F] font-bold text-xs shrink-0"
            aria-hidden="true"
          >
            S
          </span>
          <span>{{ store.settings()?.shortBrand || 'SYNKRON IS' }}</span>
        </a>

        <!-- Zone 2: Clean Single-Line Nav Links -->
        <nav
          aria-label="Main navigation"
          class="hidden lg:flex items-center gap-4 xl:gap-6 text-sm text-white/75"
        >
          <a
            [routerLink]="i18n.link('/services')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.services }}
          </a>
          <a
            [routerLink]="i18n.link('/portfolio')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.portfolio }}
          </a>
          <a
            [routerLink]="i18n.link('/digital-products')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.products }}
          </a>
          <a
            [routerLink]="i18n.link('/insights')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.insights }}
          </a>
          <a
            [routerLink]="i18n.link('/about')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.about }}
          </a>
          <a
            [routerLink]="i18n.link('/contact')"
            routerLinkActive="text-white underline decoration-[#A879FF] decoration-2 underline-offset-8"
            class="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {{ i18n.dict().nav.contact }}
          </a>
        </nav>

        <!-- Zone 3: Search, Language Switcher, Admin Button, Primary CTA -->
        <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            (click)="openSearch.emit(); mobileOpen.set(false)"
            [attr.aria-label]="i18n.dict().nav.searchLabel"
            class="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-white/70 hover:text-white hover:bg-[#A879FF]/10 transition-colors cursor-pointer"
          >
            <mat-icon class="!text-[19px] sm:!text-[20px] !w-5 !h-5">search</mat-icon>
          </button>

          <div
            class="flex items-center p-0.5 rounded-lg bg-white/[0.06] border border-white/[0.12]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              (click)="i18n.switchLanguage('en')"
              class="px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
              [class.bg-[#5C9DFF]/25]="i18n.lang() === 'en'"
              [class.text-white]="i18n.lang() === 'en'"
              [class.border]="i18n.lang() === 'en'"
              [class.border-[#5C9DFF]/40]="i18n.lang() === 'en'"
              [class.text-white/60]="i18n.lang() !== 'en'"
            >
              EN
            </button>
            <button
              type="button"
              (click)="i18n.switchLanguage('fr')"
              class="px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
              [class.bg-[#A879FF]/25]="i18n.lang() === 'fr'"
              [class.text-white]="i18n.lang() === 'fr'"
              [class.border]="i18n.lang() === 'fr'"
              [class.border-[#A879FF]/40]="i18n.lang() === 'fr'"
              [class.text-white/60]="i18n.lang() !== 'fr'"
            >
              FR
            </button>
          </div>

          <a
            routerLink="/admin"
            (click)="mobileOpen.set(false)"
            [attr.aria-label]="i18n.dict().nav.admin"
            class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs font-semibold btn-subtle-color whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[16px] !w-4 !h-4 text-[#A879FF]">admin_panel_settings</mat-icon>
            <span>{{ i18n.dict().nav.admin }}</span>
          </a>

          <a
            [routerLink]="i18n.link('/start-project')"
            (click)="mobileOpen.set(false)"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold btn-accent whitespace-nowrap shrink-0"
          >
            <span>{{ i18n.dict().nav.startProject }}</span>
            <mat-icon class="!text-[16px] !w-4 !h-4">arrow_outward</mat-icon>
          </a>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            [attr.aria-label]="mobileOpen() ? i18n.dict().nav.close : i18n.dict().nav.menu"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/80 hover:bg-white/[0.06] cursor-pointer"
          >
            <mat-icon>{{ mobileOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      <!-- Click-outside backdrop + Mobile Drawer -->
      @if (mobileOpen()) {
        <div
          class="lg:hidden fixed inset-0 top-16 z-40 bg-black/55 backdrop-blur-[2px]"
          (click)="mobileOpen.set(false)"
          aria-hidden="true"
        ></div>
        <div class="lg:hidden relative z-50 border-t border-white/[0.08] bg-[#030407]/95 backdrop-blur-xl px-4 py-5 space-y-2 shadow-2xl">
          <a
            [routerLink]="i18n.link('/')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#A879FF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.home }}
          </a>
          <a
            [routerLink]="i18n.link('/services')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#A879FF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.services }}
          </a>
          <a
            [routerLink]="i18n.link('/portfolio')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#5C9DFF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.portfolio }}
          </a>
          <a
            [routerLink]="i18n.link('/digital-products')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#A879FF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.products }}
          </a>
          <a
            [routerLink]="i18n.link('/insights')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#5C9DFF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.insights }}
          </a>
          <a
            [routerLink]="i18n.link('/about')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#A879FF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.about }}
          </a>
          <a
            [routerLink]="i18n.link('/contact')"
            (click)="mobileOpen.set(false)"
            class="block px-3 py-2.5 rounded-lg text-sm text-white/85 hover:bg-[#5C9DFF]/10 hover:text-white transition-colors"
          >
            {{ i18n.dict().nav.contact }}
          </a>

          <div class="pt-3 mt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
            <a
              routerLink="/admin"
              (click)="mobileOpen.set(false)"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold btn-subtle-color"
            >
              <mat-icon class="!text-[16px] !w-4 !h-4 text-[#A879FF]">admin_panel_settings</mat-icon>
              <span>{{ i18n.dict().nav.admin }}</span>
            </a>
            <a
              [routerLink]="i18n.link('/start-project')"
              (click)="mobileOpen.set(false)"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold btn-accent"
            >
              <span>{{ i18n.dict().nav.startProject }}</span>
              <mat-icon class="!text-[16px] !w-4 !h-4">arrow_outward</mat-icon>
            </a>
          </div>
        </div>
      }
    </header>
    <div class="h-16 w-full shrink-0" aria-hidden="true"></div>
  `,
})
export class Navbar {
  readonly i18n = inject(I18nService);
  readonly store = inject(CmsStore);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly openSearch = output<void>();
  readonly mobileOpen = signal<boolean>(false);
  readonly scrolled = signal<boolean>(false);

  readonly headerClass = computed(() =>
    this.scrolled()
      ? 'fixed top-0 left-0 right-0 z-50 w-full border-b border-white/[0.16] bg-[#030407]/95 backdrop-blur-xl shadow-lg shadow-black/60 transition-all duration-200'
      : 'fixed top-0 left-0 right-0 z-50 w-full border-b border-white/[0.08] bg-[#090A0F]/45 backdrop-blur-md transition-all duration-200',
  );

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const updateScroll = (e?: Event) => {
        const target = e?.target;
        const targetScrollTop =
          target instanceof HTMLElement ? target.scrollTop : 0;
        const scrollTop = Math.max(
          window.scrollY || 0,
          document.documentElement?.scrollTop || 0,
          document.body?.scrollTop || 0,
          targetScrollTop,
        );
        this.scrolled.set(scrollTop > 10);
      };

      const onOutsidePointerDown = (event: PointerEvent) => {
        if (!this.mobileOpen()) return;
        const target = event.target as Node | null;
        if (target && !this.el.nativeElement.contains(target)) {
          this.mobileOpen.set(false);
        }
      };

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && this.mobileOpen()) {
          this.mobileOpen.set(false);
        }
      };

      updateScroll();
      window.addEventListener('scroll', updateScroll, {passive: true});
      document.addEventListener('scroll', updateScroll, {passive: true, capture: true});
      document.addEventListener('pointerdown', onOutsidePointerDown, {capture: true});
      document.addEventListener('keydown', onKeyDown);

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', updateScroll);
        document.removeEventListener('scroll', updateScroll, {capture: true});
        document.removeEventListener('pointerdown', onOutsidePointerDown, {capture: true});
        document.removeEventListener('keydown', onKeyDown);
      });
    });
  }
}
