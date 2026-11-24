import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CmsTeamMember} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';
import {MediaImage} from '../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-team-page',
  imports: [MatIconModule, MediaImage],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">Team Management</h1>
          <p class="text-sm text-white/55">Manage public leadership profiles, roles, bios, and visibility order.</p>
        </div>
        <button
          type="button"
          (click)="openNew()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 cursor-pointer"
        >
          <mat-icon class="!text-[16px]">person_add</mat-icon>
          <span>Add Team Member</span>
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

      @if (editing(); as item) {
        <div class="surface-card-elevated rounded-2xl p-6 space-y-6">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 class="font-display text-lg font-semibold text-white">
              {{ item.id ? 'Edit Profile: ' + item.name : 'New Team Profile' }}
            </h2>
            <button type="button" (click)="editing.set(null)" class="text-xs text-white/60 hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="space-y-1">
              <label for="team-name" class="block text-xs text-white/65">Full Name</label>
              <input
                id="team-name"
                type="text"
                [value]="item.name"
                (input)="item.name = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="team-photo" class="block text-xs text-white/65">Photo URL</label>
              <input
                id="team-photo"
                type="text"
                [value]="item.photoUrl"
                (input)="item.photoUrl = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="team-order" class="block text-xs text-white/65">Sort Order</label>
              <input
                id="team-order"
                type="number"
                [value]="item.sortOrder"
                (input)="item.sortOrder = +readValue($event) || 0"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white font-mono-nums"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label for="team-linkedin" class="block text-xs text-white/65">LinkedIn URL</label>
              <input
                id="team-linkedin"
                type="text"
                [value]="item.linkedinUrl"
                (input)="item.linkedinUrl = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
            <div class="space-y-1">
              <label for="team-github" class="block text-xs text-white/65">GitHub URL</label>
              <input
                id="team-github"
                type="text"
                [value]="item.githubUrl"
                (input)="item.githubUrl = readValue($event)"
                class="w-full px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div class="flex items-center gap-4 text-xs">
            <label for="team-public" class="inline-flex items-center gap-2 cursor-pointer">
              <input
                id="team-public"
                type="checkbox"
                [checked]="item.isPublic"
                (change)="item.isPublic = readChecked($event)"
              />
              <span>Visible on Public About Page</span>
            </label>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#A879FF]">English (EN)</p>
              <div class="space-y-1">
                <label for="team-role-en" class="block text-[11px] text-white/55">Role / Title EN</label>
                <input
                  id="team-role-en"
                  type="text"
                  [value]="item.translations.en.role"
                  (input)="item.translations.en.role = readValue($event)"
                  class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
                />
              </div>
              <div class="space-y-1">
                <label for="team-bio-en" class="block text-[11px] text-white/55">Short Bio EN</label>
                <textarea
                  id="team-bio-en"
                  rows="3"
                  [value]="item.translations.en.bio"
                  (input)="item.translations.en.bio = readValue($event)"
                  class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
                ></textarea>
              </div>
            </div>
            <div class="space-y-3 p-4 rounded-xl bg-[#090A0F] border border-white/[0.08]">
              <p class="text-xs font-semibold text-[#5C9DFF]">Français (FR)</p>
              <div class="space-y-1">
                <label for="team-role-fr" class="block text-[11px] text-white/55">Poste / Titre FR</label>
                <input
                  id="team-role-fr"
                  type="text"
                  [value]="item.translations.fr.role"
                  (input)="item.translations.fr.role = readValue($event)"
                  class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
                />
              </div>
              <div class="space-y-1">
                <label for="team-bio-fr" class="block text-[11px] text-white/55">Biographie FR</label>
                <textarea
                  id="team-bio-fr"
                  rows="3"
                  [value]="item.translations.fr.bio"
                  (input)="item.translations.fr.bio = readValue($event)"
                  class="w-full px-3 py-2 rounded-lg bg-[#12131B] border border-white/10 text-xs text-white"
                ></textarea>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button" (click)="editing.set(null)" class="px-4 py-2 rounded-lg text-xs text-white/70 border border-white/15 cursor-pointer">
              Cancel
            </button>
            <button type="button" (click)="save()" [disabled]="saving()" class="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer">
              {{ saving() ? 'Saving...' : 'Save Profile' }}
            </button>
          </div>
        </div>
      }

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        @for (member of items(); track member.id) {
          <div class="surface-card rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <div class="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/10">
                  <app-media-image [src]="member.photoUrl" [alt]="member.name" />
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="font-display text-base font-semibold text-white truncate">{{ member.name }}</h3>
                    <span class="font-mono-nums text-[11px] text-white/45">#{{ member.sortOrder }}</span>
                  </div>
                  <p class="text-xs text-[#A879FF] truncate">{{ member.translations.en.role }}</p>
                  <p class="text-[11px] text-white/45 mt-1">
                    {{ member.isPublic ? 'Public Profile' : 'Hidden' }}
                  </p>
                </div>
              </div>
              <p class="text-xs text-white/65 leading-relaxed line-clamp-3">
                {{ member.translations.en.bio }}
              </p>
            </div>
            <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <button
                type="button"
                (click)="toggleVisibility(member)"
                class="text-white/65 hover:text-white cursor-pointer"
              >
                {{ member.isPublic ? 'Hide' : 'Make Public' }}
              </button>
              <div class="flex items-center gap-3">
                <button type="button" (click)="editing.set(clone(member))" class="text-white/80 hover:text-white cursor-pointer">
                  Edit
                </button>
                <button type="button" (click)="remove(member)" class="text-rose-400 hover:underline cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class AdminTeamPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);

  readonly items = signal<CmsTeamMember[]>([]);
  readonly editing = signal<CmsTeamMember | null>(null);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);
  readonly errorMsg = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  async reload(): Promise<void> {
    this.items.set(await this.api.listTeam());
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  readChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  clone(member: CmsTeamMember): CmsTeamMember {
    return structuredClone(member);
  }

  openNew(): void {
    this.errorMsg.set(null);
    this.editing.set({
      id: 0,
      name: '',
      photoUrl: '/src/assets/images/about_studio_workspace_1795465448383.jpg',
      linkedinUrl: '',
      githubUrl: '',
      isPublic: true,
      sortOrder: this.items().length + 1,
      translations: {
        en: {role: '', bio: ''},
        fr: {role: '', bio: ''},
      },
    });
  }

  async toggleVisibility(member: CmsTeamMember): Promise<void> {
    await this.api.updateTeamMember(member.id, {...member, isPublic: !member.isPublic});
    await this.reload();
    await this.store.loadBootstrap(true);
  }

  async save(): Promise<void> {
    const item = this.editing();
    if (!item) return;
    this.saving.set(true);
    this.errorMsg.set(null);
    try {
      if (item.id > 0) {
        await this.api.updateTeamMember(item.id, item);
        this.notice.set(`Updated team profile "${item.name}".`);
      } else {
        await this.api.createTeamMember(item);
        this.notice.set(`Added team profile "${item.name}".`);
      }
      this.editing.set(null);
      await this.reload();
      await this.store.loadBootstrap(true);
    } catch {
      this.errorMsg.set('Could not save team member. Check URL fields and permissions.');
    } finally {
      this.saving.set(false);
    }
  }

  async remove(member: CmsTeamMember): Promise<void> {
    try {
      await this.api.deleteTeamMember(member.id);
      this.notice.set(`Removed team profile "${member.name}".`);
      await this.reload();
      await this.store.loadBootstrap(true);
    } catch {
      this.errorMsg.set('Only Administrators or Super Admins can remove team profiles.');
    }
  }
}
