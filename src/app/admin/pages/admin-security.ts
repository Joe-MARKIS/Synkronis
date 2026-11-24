import {DatePipe} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AdminUserRecord, AuditLogEntry} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {FirebaseAuthService} from '../../core/services/firebase-auth';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-security-page',
  imports: [MatIconModule, DatePipe],
  template: `
    <div class="space-y-10">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Security, Access & Backups</h1>
          <p class="text-sm text-white/55">Manage role-based administrator access, inspect audit trails, and export full PostgreSQL JSON backups.</p>
        </div>
        <button
          type="button"
          (click)="downloadBackup()"
          [disabled]="backingUp()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">backup</mat-icon>
          <span>{{ backingUp() ? 'Preparing Backup...' : 'Export JSON Backup' }}</span>
        </button>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }
      @if (errorMsg()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300">
          {{ errorMsg() }}
        </div>
      }

      <!-- Invite Admin Form (Super Admin) -->
      @if (auth.adminProfile()?.role === 'super_admin') {
        <section class="surface-card rounded-2xl p-6 space-y-4">
          <h2 class="font-display text-lg font-semibold text-white">Authorize New CMS Administrator</h2>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div class="space-y-1">
              <label for="sec-email" class="block text-xs text-white/65">Google Account Email</label>
              <input
                id="sec-email"
                type="email"
                placeholder="colleague@synkronis.com"
                [value]="inviteEmail()"
                (input)="inviteEmail.set(readValue($event))"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="sec-name" class="block text-xs text-white/65">Display Name</label>
              <input
                id="sec-name"
                type="text"
                placeholder="Full name"
                [value]="inviteName()"
                (input)="inviteName.set(readValue($event))"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="sec-role" class="block text-xs text-white/65">Role</label>
              <select
                id="sec-role"
                [value]="inviteRole()"
                (change)="inviteRole.set(readValue($event))"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              >
                <option value="administrator">Administrator</option>
                <option value="editor">Editor</option>
                <option value="translator">Translator</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <button
              type="button"
              (click)="inviteUser()"
              [disabled]="inviting()"
              class="px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
            >
              {{ inviting() ? 'Adding...' : 'Add Admin User' }}
            </button>
          </div>
        </section>
      }

      <!-- RBAC Users Table -->
      <section class="surface-card rounded-2xl overflow-x-auto">
        <div class="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <h2 class="font-display text-base font-semibold text-white">Authorized Administrators & Roles</h2>
          <span class="text-xs text-white/45 font-mono-nums">{{ users().length }} accounts</span>
        </div>
        @if (users().length === 0) {
          <p class="p-6 text-xs text-white/45">Admin user roster is visible to Super Admins and Administrators.</p>
        } @else {
          <table class="w-full text-left text-xs">
            <thead class="border-b border-white/[0.08] text-white/50">
              <tr>
                <th class="py-3 px-4 font-medium">User</th>
                <th class="py-3 px-4 font-medium">Role</th>
                <th class="py-3 px-4 font-medium">Status</th>
                <th class="py-3 px-4 font-medium">Last Sign-In</th>
                <th class="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              @for (u of users(); track u.id) {
                <tr class="hover:bg-white/[0.02]">
                  <td class="py-3 px-4">
                    <div class="font-medium text-white">{{ u.name }}</div>
                    <div class="text-[11px] text-white/45">{{ u.email }}</div>
                  </td>
                  <td class="py-3 px-4">
                    @if (auth.adminProfile()?.role === 'super_admin') {
                      <select
                        [attr.aria-label]="'Role for ' + u.email"
                        [value]="u.role"
                        (change)="changeRole(u, readValue($event))"
                        class="px-2.5 py-1 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                      >
                        <option value="super_admin">super_admin</option>
                        <option value="administrator">administrator</option>
                        <option value="editor">editor</option>
                        <option value="translator">translator</option>
                      </select>
                    } @else {
                      <span class="capitalize text-[#A879FF]">{{ u.role.replace('_', ' ') }}</span>
                    }
                  </td>
                  <td class="py-3 px-4">
                    <span [class]="u.active ? 'text-emerald-400' : 'text-rose-400'">
                      {{ u.active ? 'Active' : 'Suspended' }}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-mono-nums text-white/55">{{ u.lastLoginAt | date: 'short' }}</td>
                  <td class="py-3 px-4 text-right space-x-3 whitespace-nowrap">
                    @if (auth.adminProfile()?.role === 'super_admin' && u.id !== auth.adminProfile()?.id) {
                      <button type="button" (click)="toggleActive(u)" class="text-white/75 hover:text-white cursor-pointer">
                        {{ u.active ? 'Suspend' : 'Activate' }}
                      </button>
                      <button type="button" (click)="removeUser(u)" class="text-rose-400 hover:underline cursor-pointer">
                        Remove
                      </button>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </section>

      <!-- Audit Logs -->
      <section class="surface-card rounded-2xl overflow-x-auto">
        <div class="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <h2 class="font-display text-base font-semibold text-white">Security & Mutation Audit Log</h2>
          <span class="text-xs text-white/45 font-mono-nums">Latest 100 events</span>
        </div>
        <table class="w-full text-left text-xs">
          <thead class="border-b border-white/[0.08] text-white/50">
            <tr>
              <th class="py-3 px-4 font-medium">Timestamp</th>
              <th class="py-3 px-4 font-medium">Actor</th>
              <th class="py-3 px-4 font-medium">Action</th>
              <th class="py-3 px-4 font-medium">Entity</th>
              <th class="py-3 px-4 font-medium">Details</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            @for (log of logs(); track log.id) {
              <tr>
                <td class="py-2.5 px-4 font-mono-nums text-white/50 whitespace-nowrap">{{ log.createdAt | date: 'short' }}</td>
                <td class="py-2.5 px-4 text-white/80">{{ log.actorEmail }}</td>
                <td class="py-2.5 px-4 font-mono-nums text-[#5C9DFF]">{{ log.action }}</td>
                <td class="py-2.5 px-4 text-white/60">{{ log.entityType }} #{{ log.entityId }}</td>
                <td class="py-2.5 px-4 text-white/70">{{ log.details }}</td>
              </tr>
            }
          </tbody>
        </table>
      </section>
    </div>
  `,
})
export class AdminSecurityPage implements OnInit {
  private readonly api = inject(AdminApiService);
  readonly auth = inject(FirebaseAuthService);

  readonly users = signal<AdminUserRecord[]>([]);
  readonly logs = signal<AuditLogEntry[]>([]);
  readonly inviteEmail = signal('');
  readonly inviteName = signal('');
  readonly inviteRole = signal('editor');
  readonly inviting = signal(false);
  readonly backingUp = signal(false);
  readonly notice = signal<string | null>(null);
  readonly errorMsg = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    const [logsRes] = await Promise.all([this.api.listAuditLogs()]);
    this.logs.set(logsRes);
    try {
      this.users.set(await this.api.listUsers());
    } catch {
      this.users.set([]);
    }
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  async inviteUser(): Promise<void> {
    this.errorMsg.set(null);
    this.notice.set(null);
    const email = this.inviteEmail().trim().toLowerCase();
    if (!email) {
      this.errorMsg.set('Please enter a valid Google email address.');
      return;
    }
    this.inviting.set(true);
    try {
      await this.api.createUser({
        email,
        name: this.inviteName().trim(),
        role: this.inviteRole(),
      });
      this.inviteEmail.set('');
      this.inviteName.set('');
      this.notice.set(`Authorized ${email}. They can now sign in with Google.`);
      await this.reload();
    } catch (err) {
      const msg = err instanceof HttpErrorResponse ? (err.error as {error?: string})?.error : null;
      this.errorMsg.set(msg || 'Failed to add administrator.');
    } finally {
      this.inviting.set(false);
    }
  }

  async changeRole(user: AdminUserRecord, role: string): Promise<void> {
    this.errorMsg.set(null);
    try {
      await this.api.updateUser(user.id, {role});
      this.notice.set(`Updated role for ${user.email} to ${role}.`);
      await this.reload();
    } catch {
      this.errorMsg.set('Failed to update administrator role.');
    }
  }

  async toggleActive(user: AdminUserRecord): Promise<void> {
    this.errorMsg.set(null);
    try {
      await this.api.updateUser(user.id, {active: !user.active});
      this.notice.set(`Updated status for ${user.email}.`);
      await this.reload();
    } catch {
      this.errorMsg.set('Failed to update administrator status.');
    }
  }

  async removeUser(user: AdminUserRecord): Promise<void> {
    this.errorMsg.set(null);
    try {
      await this.api.deleteUser(user.id);
      this.notice.set(`Removed ${user.email} from CMS access.`);
      await this.reload();
    } catch (err) {
      const msg = err instanceof HttpErrorResponse ? (err.error as {error?: string})?.error : null;
      this.errorMsg.set(msg || 'Failed to remove administrator.');
    }
  }

  async downloadBackup(): Promise<void> {
    this.backingUp.set(true);
    try {
      const blob = await this.api.downloadBackup();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `synkron-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
      this.notice.set('Full JSON CMS database backup exported.');
      await this.reload();
    } catch {
      this.errorMsg.set('Only Administrators or Super Admins can export full backups.');
    } finally {
      this.backingUp.set(false);
    }
  }
}
