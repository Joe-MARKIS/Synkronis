import {isPlatformBrowser} from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {FirebaseAuthService} from '../core/services/firebase-auth';

interface AdminNavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <div class="min-h-screen bg-transparent text-[#F4F5F8] flex flex-col lg:flex-row">
      <!-- Mobile Header -->
      <div class="lg:hidden sticky top-0 z-30 h-14 px-4 border-b border-white/[0.08] bg-[#090A0F]/90 backdrop-blur-xl flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A879FF] to-[#5C9DFF] flex items-center justify-center text-[#090A0F] font-display font-bold text-xs">
            S
          </span>
          <span class="font-display font-semibold text-sm text-white">SYNKRON ADMIN</span>
        </div>
        <button
          type="button"
          (click)="mobileMenu.set(!mobileMenu())"
          class="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:bg-white/10 cursor-pointer"
        >
          <mat-icon>{{ mobileMenu() ? 'close' : 'menu' }}</mat-icon>
        </button>
      </div>

      @if (mobileMenu()) {
        <div
          class="lg:hidden fixed inset-0 top-14 z-20 bg-black/55 backdrop-blur-[2px]"
          (click)="mobileMenu.set(false)"
          aria-hidden="true"
        ></div>
      }

      <!-- Fixed Desktop Sidebar / Mobile Overlay -->
      <aside
        class="fixed lg:static inset-y-0 top-14 lg:top-0 left-0 z-30 w-64 lg:shrink-0 border-r border-white/[0.08] bg-[#0D0E14]/95 backdrop-blur-md flex flex-col justify-between overflow-y-auto"
        [class.hidden]="!mobileMenu()"
        [class.lg:flex]="true"
      >
        <div class="p-5 space-y-6">
          <div class="hidden lg:flex items-center gap-2.5 px-2">
            <span class="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A879FF] to-[#5C9DFF] flex items-center justify-center text-[#090A0F] font-display font-bold text-xs">
              S
            </span>
            <span class="font-display font-semibold tracking-tight text-sm text-white">
              SYNKRON ADMIN
            </span>
          </div>

          <nav aria-label="Admin menu" class="space-y-1">
            @for (item of navItems; track item.route) {
              <a
                [routerLink]="item.route"
                routerLinkActive="bg-gradient-to-r from-[#A879FF]/20 to-[#5C9DFF]/15 text-white border border-[#A879FF]/30"
                (click)="mobileMenu.set(false)"
                class="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-white/65 hover:text-white hover:bg-white/[0.05] transition-colors"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">{{ item.icon }}</mat-icon>
                <span class="truncate">{{ item.label }}</span>
              </a>
            }
          </nav>
        </div>

        <div class="p-4 border-t border-white/[0.08] space-y-3">
          @if (auth.adminProfile(); as profile) {
            <div class="px-2 space-y-0.5">
              <p class="text-xs font-medium text-white truncate">{{ profile.name }}</p>
              <p class="text-[11px] text-white/45 truncate">{{ profile.email }}</p>
              <p class="text-[11px] text-[#A879FF] capitalize">{{ profile.role.replace('_', ' ') }}</p>
            </div>
          }
          <div class="flex items-center gap-2">
            <a
              routerLink="/fr"
              (click)="mobileMenu.set(false)"
              class="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs btn-subtle-color"
            >
              <mat-icon class="!text-[15px]">open_in_new</mat-icon>
              <span>Public Site</span>
            </a>
            <button
              type="button"
              (click)="logout()"
              class="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs text-rose-300 border border-rose-500/20 hover:bg-rose-500/10 cursor-pointer"
            >
              <mat-icon class="!text-[15px]">logout</mat-icon>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Viewport -->
      <div class="flex-1 min-w-0 flex flex-col">
        <main class="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AdminLayout {
  readonly auth = inject(FirebaseAuthService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly mobileMenu = signal(false);

  readonly navItems: AdminNavItem[] = [
    {label: 'Dashboard', route: '/admin/dashboard', icon: 'dashboard'},
    {label: 'Homepage Management', route: '/admin/homepage', icon: 'home'},
    {label: 'Services', route: '/admin/services', icon: 'handyman'},
    {label: 'Portfolio', route: '/admin/portfolio', icon: 'work'},
    {label: 'Digital Products', route: '/admin/products', icon: 'inventory_2'},
    {label: 'Team Management', route: '/admin/team', icon: 'group'},
    {label: 'Insights / Blog', route: '/admin/insights', icon: 'article'},
    {label: 'Messages & Inquiries', route: '/admin/inquiries', icon: 'inbox'},
    {label: 'Media Library', route: '/admin/media', icon: 'perm_media'},
    {label: 'Languages & Translations', route: '/admin/translations', icon: 'translate'},
    {label: 'Site Settings', route: '/admin/settings', icon: 'tune'},
    {label: 'Analytics', route: '/admin/analytics', icon: 'analytics'},
    {label: 'Security & Access', route: '/admin/security', icon: 'security'},
  ];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const onPointerDown = (event: PointerEvent) => {
        if (!this.mobileMenu()) return;
        const target = event.target as Node | null;
        const aside = this.el.nativeElement.querySelector('aside');
        const toggleBtn = this.el.nativeElement.querySelector('button');
        if (
          target &&
          aside &&
          !aside.contains(target) &&
          (!toggleBtn || !toggleBtn.contains(target))
        ) {
          this.mobileMenu.set(false);
        }
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && this.mobileMenu()) {
          this.mobileMenu.set(false);
        }
      };
      document.addEventListener('pointerdown', onPointerDown, {capture: true});
      document.addEventListener('keydown', onKeyDown);
      this.destroyRef.onDestroy(() => {
        document.removeEventListener('pointerdown', onPointerDown, {capture: true});
        document.removeEventListener('keydown', onKeyDown);
      });
    });
  }

  async logout(): Promise<void> {
    await this.auth.signOutAdmin();
    await this.router.navigateByUrl('/admin/login');
  }
}
