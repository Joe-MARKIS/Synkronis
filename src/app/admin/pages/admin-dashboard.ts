import {DatePipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {AdminApiService, DashboardPayload} from '../../core/services/admin-api';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-dashboard-page',
  imports: [RouterLink, MatIconModule, DatePipe],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">
            Dashboard
          </h1>
          <p class="text-sm text-white/55">
            Operational overview of Synkron IS published content, inquiries, and activity.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <a
            routerLink="/admin/services"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 text-white hover:bg-white/15"
          >
            <mat-icon class="!text-[16px]">add</mat-icon>
            <span>New Service</span>
          </a>
          <a
            routerLink="/admin/portfolio"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 text-white hover:bg-white/15"
          >
            <mat-icon class="!text-[16px]">add</mat-icon>
            <span>New Project</span>
          </a>
          <a
            routerLink="/admin/products"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white text-[#090A0F] hover:bg-white/90"
          >
            <mat-icon class="!text-[16px]">add</mat-icon>
            <span>New Product</span>
          </a>
        </div>
      </div>

      @if (loading()) {
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          @for (n of [1,2,3,4]; track n) {
            <div class="h-24 rounded-xl bg-white/[0.04]"></div>
          }
        </div>
      } @else if (data(); as d) {
        <!-- Key Counters -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Published Services</p>
            <p class="font-mono-nums text-2xl font-semibold text-white">{{ d.stats.publishedServices }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Portfolio Projects</p>
            <p class="font-mono-nums text-2xl font-semibold text-white">{{ d.stats.publishedProjects }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Digital Products</p>
            <p class="font-mono-nums text-2xl font-semibold text-white">{{ d.stats.publishedProducts }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Client Reviews</p>
            <p class="font-mono-nums text-2xl font-semibold text-[#5C9DFF]">{{ d.stats.publishedReviews }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">New Inquiries</p>
            <p class="font-mono-nums text-2xl font-semibold text-[#A879FF]">{{ d.stats.newInquiries }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Project Requests</p>
            <p class="font-mono-nums text-2xl font-semibold text-[#5C9DFF]">{{ d.stats.projectInquiries }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Unpublished / Partial</p>
            <p class="font-mono-nums text-2xl font-semibold text-white">{{ d.stats.draftsCount }}</p>
          </div>
          <div class="surface-card rounded-xl p-5 space-y-1">
            <p class="text-xs text-white/50">Tracked Page Views</p>
            <p class="font-mono-nums text-2xl font-semibold text-white">{{ d.stats.totalViews }}</p>
          </div>
        </div>

        <!-- Shortcuts -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a routerLink="/admin/homepage" class="surface-card rounded-xl p-4 flex items-center justify-between hover:border-white/25">
            <span class="text-sm font-medium text-white">Edit Homepage</span>
            <mat-icon class="!text-[18px] text-white/50">arrow_forward</mat-icon>
          </a>
          <a routerLink="/admin/portfolio" class="surface-card rounded-xl p-4 flex items-center justify-between hover:border-white/25">
            <span class="text-sm font-medium text-white">Manage Portfolio</span>
            <mat-icon class="!text-[18px] text-white/50">arrow_forward</mat-icon>
          </a>
          <a routerLink="/admin/products" class="surface-card rounded-xl p-4 flex items-center justify-between hover:border-white/25">
            <span class="text-sm font-medium text-white">Manage Digital Products</span>
            <mat-icon class="!text-[18px] text-white/50">arrow_forward</mat-icon>
          </a>
          <a routerLink="/admin/reviews" class="surface-card rounded-xl p-4 flex items-center justify-between hover:border-white/25">
            <span class="text-sm font-medium text-white">Manage Client Reviews</span>
            <mat-icon class="!text-[18px] text-white/50">arrow_forward</mat-icon>
          </a>
        </div>

        <!-- Recent Activity & Inquiries -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="surface-card rounded-xl p-6 space-y-4">
            <h2 class="font-display text-base font-semibold text-white">Recent Inquiries</h2>
            @if (d.recentInquiries.length === 0) {
              <p class="text-xs text-white/50">No messages or project requests received yet.</p>
            } @else {
              <div class="divide-y divide-white/[0.06]">
                @for (inq of d.recentInquiries; track inq.id) {
                  <div class="py-3 flex items-start justify-between gap-4">
                    <div class="min-w-0">
                      <p class="text-sm font-medium text-white truncate">
                        {{ inq.name }} · <span class="text-white/55">{{ inq.kind }}</span>
                      </p>
                      <p class="text-xs text-white/50 truncate">{{ inq.email }} — {{ inq.message }}</p>
                    </div>
                    <span class="text-xs font-medium text-[#5C9DFF] shrink-0">{{ inq.status }}</span>
                  </div>
                }
              </div>
            }
          </div>

          <div class="surface-card rounded-xl p-6 space-y-4">
            <h2 class="font-display text-base font-semibold text-white">Recent Activity</h2>
            @if (d.recentActivity.length === 0) {
              <p class="text-xs text-white/50">No recent administrative changes logged.</p>
            } @else {
              <div class="divide-y divide-white/[0.06]">
                @for (log of d.recentActivity; track log.id) {
                  <div class="py-3 flex items-start justify-between gap-4">
                    <div class="min-w-0">
                      <p class="text-xs text-white truncate">{{ log.details }}</p>
                      <p class="text-[11px] text-white/45">{{ log.actorEmail }} · {{ log.action }}</p>
                    </div>
                    <span class="font-mono-nums text-[11px] text-white/45 shrink-0">
                      {{ log.createdAt | date: 'short' }}
                    </span>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminDashboardPage implements OnInit {
  private readonly api = inject(AdminApiService);
  readonly loading = signal(true);
  readonly data = signal<DashboardPayload | null>(null);

  async ngOnInit(): Promise<void> {
    try {
      this.data.set(await this.api.getDashboard());
    } finally {
      this.loading.set(false);
    }
  }
}
