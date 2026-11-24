import {DatePipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsInquiry} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';

type InquiryStatus = CmsInquiry['status'];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-inquiries-page',
  imports: [MatIconModule, DatePipe],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Messages & Project Inquiries</h1>
          <p class="text-sm text-white/55">Review inbound contact messages and project proposals, assign owners, and export leads.</p>
        </div>
        <button
          type="button"
          (click)="exportCsv()"
          [disabled]="exporting()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">download</mat-icon>
          <span>{{ exporting() ? 'Exporting...' : 'Export CSV' }}</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      <!-- Filters & Search -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2">
          @for (tab of filterTabs; track tab.key) {
            <button
              type="button"
              (click)="activeFilter.set(tab.key)"
              class="px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
              [class]="activeFilter() === tab.key ? 'bg-white text-[#090A0F] font-semibold' : 'border border-white/10 text-white/70 hover:bg-white/[0.05]'"
            >
              {{ tab.label }}
            </button>
          }
        </div>
        <div class="relative w-full lg:w-72">
          <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 !text-[16px] text-white/40">search</mat-icon>
          <input
            type="search"
            aria-label="Search inquiries"
            placeholder="Search name, email, company..."
            [value]="search()"
            (input)="search.set(readValue($event))"
            class="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D0E14] border border-white/10 text-xs text-white placeholder:text-white/35"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Inquiries List -->
        <div class="lg:col-span-7 surface-card rounded-2xl overflow-hidden divide-y divide-white/[0.06]">
          @if (filtered().length === 0) {
            <div class="p-10 text-center text-xs text-white/45">No inquiries match the current filter.</div>
          } @else {
            @for (inq of filtered(); track inq.id) {
              <button
                type="button"
                (click)="selectInquiry(inq)"
                class="w-full text-left p-4 hover:bg-white/[0.03] transition-colors flex items-start justify-between gap-4 cursor-pointer"
                [class.bg-white/[0.05]]="selected()?.id === inq.id"
              >
                <div class="min-w-0 space-y-1">
                  <div class="flex items-center gap-2 text-[11px] text-white/45">
                    <span class="uppercase tracking-wider text-[#A879FF]">{{ inq.kind }}</span>
                    <span>·</span>
                    <span class="uppercase">{{ inq.language }}</span>
                    <span>·</span>
                    <span class="font-mono-nums">{{ inq.createdAt | date: 'short' }}</span>
                  </div>
                  <p class="text-sm font-medium text-white truncate">
                    {{ inq.name }}
                    @if (inq.company) {
                      <span class="text-white/50 font-normal">— {{ inq.company }}</span>
                    }
                  </p>
                  <p class="text-xs text-white/60 line-clamp-1">{{ inq.message }}</p>
                </div>
                <span class="text-[11px] shrink-0 font-medium" [class]="statusTextClass(inq.status)">
                  {{ inq.status }}
                </span>
              </button>
            }
          }
        </div>

        <!-- Detail Drawer / Editor -->
        <div class="lg:col-span-5 surface-card-elevated rounded-2xl p-6 space-y-5">
          @if (selected(); as current) {
            <div class="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p class="text-[11px] uppercase tracking-wider text-[#A879FF]">
                  {{ current.kind === 'project' ? 'Project Proposal' : 'Contact Message' }} · #{{ current.id }}
                </p>
                <h2 class="font-display text-xl font-semibold text-white mt-1">{{ current.name }}</h2>
                <p class="text-xs text-white/60">{{ current.email }}</p>
              </div>
              <button
                type="button"
                (click)="remove(current)"
                class="text-xs text-rose-400 hover:underline cursor-pointer"
              >
                Delete
              </button>
            </div>

            <dl class="grid grid-cols-2 gap-3 text-xs border-b border-white/[0.08] pb-4">
              <div>
                <dt class="text-white/45">Company</dt>
                <dd class="text-white mt-0.5">{{ current.company || '—' }}</dd>
              </div>
              <div>
                <dt class="text-white/45">Phone</dt>
                <dd class="text-white font-mono-nums mt-0.5">{{ current.phone || '—' }}</dd>
              </div>
              <div>
                <dt class="text-white/45">Service Scope</dt>
                <dd class="text-white mt-0.5">{{ current.serviceType || 'General' }}</dd>
              </div>
              <div>
                <dt class="text-white/45">Budget / Timeline</dt>
                <dd class="text-white font-mono-nums mt-0.5">
                  {{ current.budget || '—' }} / {{ current.timeline || '—' }}
                </dd>
              </div>
            </dl>

            <div class="space-y-1.5">
              <p class="text-xs text-white/45">Message ({{ current.language.toUpperCase() }})</p>
              <div class="p-3.5 rounded-xl bg-[#090A0F] border border-white/[0.08] text-xs text-white/85 leading-relaxed whitespace-pre-line">
                {{ current.message }}
              </div>
            </div>

            <div class="space-y-3 pt-2 border-t border-white/[0.08]">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label for="inq-status" class="block text-xs text-white/65">Status</label>
                  <select
                    id="inq-status"
                    [value]="draftStatus()"
                    (change)="draftStatus.set(readStatus($event))"
                    class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                  >
                    @for (st of statuses; track st) {
                      <option [value]="st">{{ st }}</option>
                    }
                  </select>
                </div>
                <div class="space-y-1">
                  <label for="inq-assigned" class="block text-xs text-white/65">Assigned To</label>
                  <input
                    id="inq-assigned"
                    type="text"
                    placeholder="Owner or team"
                    [value]="draftAssigned()"
                    (input)="draftAssigned.set(readValue($event))"
                    class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div class="space-y-1">
                <label for="inq-notes" class="block text-xs text-white/65">Internal Notes</label>
                <textarea
                  id="inq-notes"
                  rows="3"
                  placeholder="Private follow-up notes (not visible publicly)"
                  [value]="draftNotes()"
                  (input)="draftNotes.set(readValue($event))"
                  class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                ></textarea>
              </div>

              <button
                type="button"
                (click)="saveSelected()"
                [disabled]="saving()"
                class="w-full py-2.5 rounded-xl text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
              >
                {{ saving() ? 'Saving...' : 'Update Inquiry' }}
              </button>
            </div>
          } @else {
            <div class="py-16 text-center space-y-2 text-white/45">
              <mat-icon class="!text-3xl">mark_email_unread</mat-icon>
              <p class="text-xs">Select an inquiry from the inbox to inspect details and update status.</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class AdminInquiriesPage implements OnInit {
  private readonly api = inject(AdminApiService);

  readonly items = signal<CmsInquiry[]>([]);
  readonly selected = signal<CmsInquiry | null>(null);
  readonly activeFilter = signal<string>('all');
  readonly search = signal('');
  readonly saving = signal(false);
  readonly exporting = signal(false);
  readonly notice = signal<string | null>(null);

  readonly draftStatus = signal<InquiryStatus>('New');
  readonly draftAssigned = signal('');
  readonly draftNotes = signal('');

  readonly statuses: InquiryStatus[] = ['New', 'Read', 'In Progress', 'Replied', 'Closed', 'Archived'];

  readonly filterTabs = [
    {key: 'all', label: 'All'},
    {key: 'contact', label: 'Contact'},
    {key: 'project', label: 'Projects'},
    {key: 'New', label: 'New'},
    {key: 'In Progress', label: 'In Progress'},
    {key: 'Replied', label: 'Replied'},
    {key: 'Closed', label: 'Closed'},
  ];

  readonly filtered = computed(() => {
    const f = this.activeFilter();
    const q = this.search().trim().toLowerCase();
    return this.items().filter((item) => {
      const matchTab =
        f === 'all' ||
        (f === 'contact' && item.kind === 'contact') ||
        (f === 'project' && item.kind === 'project') ||
        item.status === f;
      if (!matchTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.serviceType.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  });

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    const rows = await this.api.listInquiries();
    this.items.set(rows);
    const curr = this.selected();
    if (curr) {
      const refreshed = rows.find((r) => r.id === curr.id) || null;
      if (refreshed) this.selectInquiry(refreshed);
      else this.selected.set(null);
    } else if (rows.length > 0) {
      this.selectInquiry(rows[0]);
    }
  }

  selectInquiry(inq: CmsInquiry): void {
    this.selected.set(inq);
    this.draftStatus.set(inq.status);
    this.draftAssigned.set(inq.assignedTo || '');
    this.draftNotes.set(inq.internalNotes || '');
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  readStatus(event: Event): InquiryStatus {
    return (event.target as HTMLSelectElement).value as InquiryStatus;
  }

  statusTextClass(status: string): string {
    if (status === 'New') return 'text-[#A879FF]';
    if (status === 'In Progress') return 'text-[#5C9DFF]';
    if (status === 'Replied' || status === 'Closed') return 'text-emerald-400';
    return 'text-white/45';
  }

  async saveSelected(): Promise<void> {
    const curr = this.selected();
    if (!curr) return;
    this.saving.set(true);
    try {
      await this.api.updateInquiry(curr.id, {
        status: this.draftStatus(),
        assignedTo: this.draftAssigned(),
        internalNotes: this.draftNotes(),
      });
      this.notice.set(`Updated inquiry #${curr.id}.`);
      await this.reload();
    } finally {
      this.saving.set(false);
    }
  }

  async remove(inq: CmsInquiry): Promise<void> {
    await this.api.deleteInquiry(inq.id);
    this.selected.set(null);
    this.notice.set(`Deleted inquiry #${inq.id}.`);
    await this.reload();
  }

  async exportCsv(): Promise<void> {
    this.exporting.set(true);
    try {
      const blob = await this.api.exportInquiriesCsv();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `synkron-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      anchor.click();
      URL.revokeObjectURL(url);
    } finally {
      this.exporting.set(false);
    }
  }
}
