import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AnalyticsOverview} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-analytics-page',
  imports: [MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Analytics Overview</h1>
          <p class="text-sm text-white/55">Real-time PostgreSQL page telemetry, bilingual audience split, and inquiry conversion metrics.</p>
        </div>
        <button
          type="button"
          (click)="load()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs border border-white/15 text-white/80 hover:bg-white/[0.06] cursor-pointer"
        >
          <mat-icon class="!text-[16px]">refresh</mat-icon>
          <span>Refresh Metrics</span>
        </button>
      </div>

      @if (data(); as stats) {
        <!-- Top KPIs -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div class="surface-card rounded-2xl p-6 space-y-2">
            <p class="text-xs text-white/50">Total Public Page Views</p>
            <p class="font-display font-mono-nums text-4xl font-semibold text-white">{{ stats.totalViews }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-2">
            <p class="text-xs text-white/50">Total Lead & Contact Submissions</p>
            <p class="font-display font-mono-nums text-4xl font-semibold text-[#A879FF]">{{ stats.totalInquiries }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-2">
            <p class="text-xs text-white/50">Visitor-to-Inquiry Conversion Rate</p>
            <p class="font-display font-mono-nums text-4xl font-semibold text-[#5C9DFF]">{{ stats.conversionRate }}%</p>
          </div>
        </div>

        <!-- Language Breakdown -->
        <div class="surface-card rounded-2xl p-6 space-y-4">
          <h2 class="font-display text-lg font-semibold text-white">Language Breakdown (EN vs FR)</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            @for (lang of languageRows(); track lang.code) {
              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-medium text-white">{{ lang.label }}</span>
                  <span class="font-mono-nums text-white/65">{{ lang.views }} views ({{ lang.percent }}%)</span>
                </div>
                <div class="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    [class]="lang.code === 'en' ? 'bg-[#A879FF]' : 'bg-[#5C9DFF]'"
                    [style.width.%]="lang.percent"
                  ></div>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Tables -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="surface-card rounded-2xl p-6 space-y-4">
            <h2 class="font-display text-lg font-semibold text-white">Top Public Routes</h2>
            @if (stats.topPages.length === 0) {
              <p class="text-xs text-white/45 py-4">No page views recorded yet.</p>
            } @else {
              <table class="w-full text-left text-xs">
                <thead class="border-b border-white/[0.08] text-white/50">
                  <tr>
                    <th class="py-2 font-medium">Route Path</th>
                    <th class="py-2 font-medium text-right">Views</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/[0.06]">
                  @for (p of stats.topPages; track p.path) {
                    <tr>
                      <td class="py-2.5 text-white/85 font-mono-nums">{{ p.path }}</td>
                      <td class="py-2.5 text-right font-mono-nums text-white">{{ p.views }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>

          <div class="surface-card rounded-2xl p-6 space-y-4">
            <h2 class="font-display text-lg font-semibold text-white">Most Viewed Catalog & Editorial Items</h2>
            @if (stats.topEntities.length === 0) {
              <p class="text-xs text-white/45 py-4">No entity views recorded yet.</p>
            } @else {
              <table class="w-full text-left text-xs">
                <thead class="border-b border-white/[0.08] text-white/50">
                  <tr>
                    <th class="py-2 font-medium">Type</th>
                    <th class="py-2 font-medium">Slug</th>
                    <th class="py-2 font-medium text-right">Views</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/[0.06]">
                  @for (e of stats.topEntities; track e.entityType + e.entitySlug) {
                    <tr>
                      <td class="py-2.5 capitalize text-[#A879FF]">{{ e.entityType }}</td>
                      <td class="py-2.5 font-mono-nums text-white/85">{{ e.entitySlug }}</td>
                      <td class="py-2.5 text-right font-mono-nums text-white">{{ e.views }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
        </div>
      } @else {
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          @for (n of [1, 2, 3]; track n) {
            <div class="h-28 rounded-2xl bg-white/[0.03] animate-pulse"></div>
          }
        </div>
      }
    </div>
  `,
})
export class AdminAnalyticsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  readonly data = signal<AnalyticsOverview | null>(null);

  readonly languageRows = computed(() => {
    const d = this.data();
    const enViews = d?.languages.find((l) => l.language === 'en')?.views || 0;
    const frViews = d?.languages.find((l) => l.language === 'fr')?.views || 0;
    const total = enViews + frViews;
    return [
      {
        code: 'en',
        label: 'English (/en)',
        views: enViews,
        percent: total > 0 ? Math.round((enViews / total) * 100) : 0,
      },
      {
        code: 'fr',
        label: 'Français (/fr)',
        views: frViews,
        percent: total > 0 ? Math.round((frViews / total) * 100) : 0,
      },
    ];
  });

  async ngOnInit(): Promise<void> {
    await this.load();
  }

  async load(): Promise<void> {
    this.data.set(await this.api.getAnalytics());
  }
}
