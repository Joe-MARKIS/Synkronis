import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {HomepageConfig} from '../../core/models/cms.models';
import {AdminApiService} from '../../core/services/admin-api';
import {CmsStore} from '../../core/services/cms-store';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-homepage-page',
  imports: [RouterLink, MatIconModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-white">
            Homepage Management
          </h1>
          <p class="text-sm text-white/55">
            Configure Hero copy, Intro, Why Synkron IS, Final CTA, and section visibility or order.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <a
            routerLink="/en"
            target="_blank"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-white/15 text-white hover:bg-white/[0.06]"
          >
            <mat-icon class="!text-[16px]">visibility</mat-icon>
            <span>Preview Site</span>
          </a>
          <button
            type="button"
            (click)="save()"
            [disabled]="saving()"
            class="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-semibold bg-white text-[#090A0F] hover:bg-white/90 disabled:opacity-50 cursor-pointer"
          >
            <mat-icon class="!text-[16px]">save</mat-icon>
            <span>{{ saving() ? 'Saving...' : 'Save Changes' }}</span>
          </button>
        </div>
      </div>

      @if (notice()) {
        <div class="rounded-xl px-4 py-3 text-xs bg-[#5C9DFF]/15 border border-[#5C9DFF]/30 text-[#5C9DFF]">
          {{ notice() }}
        </div>
      }

      @if (hp(); as cfg) {
        <!-- Section Order & Visibility -->
        <section class="surface-card rounded-xl p-6 space-y-4">
          <h2 class="font-display text-base font-semibold text-white">
            Sections Visibility &amp; Order
          </h2>
          <div class="space-y-2">
            @for (sec of cfg.sectionsOrder; track sec.id; let i = $index) {
              <div class="flex items-center justify-between gap-4 px-4 py-2.5 rounded-lg bg-[#090A0F] border border-white/[0.08]">
                <div class="flex items-center gap-3">
                  <span class="font-mono-nums text-xs text-white/40">0{{ i + 1 }}</span>
                  <span class="text-sm font-medium text-white capitalize">{{ sec.id }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    (click)="moveSection(i, -1)"
                    [disabled]="i === 0"
                    class="w-7 h-7 rounded bg-white/[0.06] text-white/75 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    title="Move up"
                  >
                    <mat-icon class="!text-[16px]">arrow_upward</mat-icon>
                  </button>
                  <button
                    type="button"
                    (click)="moveSection(i, 1)"
                    [disabled]="i === cfg.sectionsOrder.length - 1"
                    class="w-7 h-7 rounded bg-white/[0.06] text-white/75 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    title="Move down"
                  >
                    <mat-icon class="!text-[16px]">arrow_downward</mat-icon>
                  </button>
                  <button
                    type="button"
                    (click)="toggleSection(sec.id)"
                    class="px-3 py-1 rounded text-xs font-medium cursor-pointer"
                    [class.bg-[#5C9DFF]/20]="sec.visible"
                    [class.text-[#5C9DFF]]="sec.visible"
                    [class.bg-white/5]="!sec.visible"
                    [class.text-white/45]="!sec.visible"
                  >
                    {{ sec.visible ? 'Visible' : 'Hidden' }}
                  </button>
                </div>
              </div>
            }
          </div>
        </section>

        <!-- Hero Section -->
        <section class="surface-card rounded-xl p-6 space-y-5">
          <h2 class="font-display text-base font-semibold text-white">Hero Block</h2>
          <div class="space-y-1.5">
            <label for="home-hero-img" class="block text-xs text-white/65">Hero Image URL</label>
            <input
              id="home-hero-img"
              type="text"
              [value]="cfg.hero.image"
              (input)="updateHeroImage($any($event.target).value)"
              class="w-full px-3.5 py-2.5 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
            />
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-3">
              <p class="text-xs font-semibold text-[#A879FF]">English (EN)</p>
              <input
                type="text"
                [value]="cfg.hero.en.title"
                (input)="updateHeroText('en', 'title', $any($event.target).value)"
                placeholder="Hero Title EN"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <textarea
                rows="3"
                [value]="cfg.hero.en.description"
                (input)="updateHeroText('en', 'description', $any($event.target).value)"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              ></textarea>
              <div class="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  [value]="cfg.hero.en.primaryCta"
                  (input)="updateHeroText('en', 'primaryCta', $any($event.target).value)"
                  class="px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  [value]="cfg.hero.en.secondaryCta"
                  (input)="updateHeroText('en', 'secondaryCta', $any($event.target).value)"
                  class="px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                />
              </div>
            </div>
            <div class="space-y-3">
              <p class="text-xs font-semibold text-[#5C9DFF]">Français (FR)</p>
              <input
                type="text"
                [value]="cfg.hero.fr.title"
                (input)="updateHeroText('fr', 'title', $any($event.target).value)"
                placeholder="Titre Hero FR"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <textarea
                rows="3"
                [value]="cfg.hero.fr.description"
                (input)="updateHeroText('fr', 'description', $any($event.target).value)"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              ></textarea>
              <div class="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  [value]="cfg.hero.fr.primaryCta"
                  (input)="updateHeroText('fr', 'primaryCta', $any($event.target).value)"
                  class="px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  [value]="cfg.hero.fr.secondaryCta"
                  (input)="updateHeroText('fr', 'secondaryCta', $any($event.target).value)"
                  class="px-3 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
                />
              </div>
            </div>
          </div>
        </section>

        <!-- Intro & CTA -->
        <section class="surface-card rounded-xl p-6 space-y-5">
          <h2 class="font-display text-base font-semibold text-white">Intro &amp; Final CTA</h2>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-3">
              <p class="text-xs font-semibold text-[#A879FF]">Intro EN</p>
              <input
                type="text"
                [value]="cfg.intro.en.title"
                (input)="updateIntro('en', 'title', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <textarea
                rows="3"
                [value]="cfg.intro.en.body"
                (input)="updateIntro('en', 'body', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              ></textarea>
              <p class="text-xs font-semibold text-[#A879FF] pt-2">CTA EN</p>
              <input
                type="text"
                [value]="cfg.cta.en.title"
                (input)="updateCta('en', 'title', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <input
                type="text"
                [value]="cfg.cta.en.buttonLabel"
                (input)="updateCta('en', 'buttonLabel', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>

            <div class="space-y-3">
              <p class="text-xs font-semibold text-[#5C9DFF]">Intro FR</p>
              <input
                type="text"
                [value]="cfg.intro.fr.title"
                (input)="updateIntro('fr', 'title', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <textarea
                rows="3"
                [value]="cfg.intro.fr.body"
                (input)="updateIntro('fr', 'body', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              ></textarea>
              <p class="text-xs font-semibold text-[#5C9DFF] pt-2">CTA FR</p>
              <input
                type="text"
                [value]="cfg.cta.fr.title"
                (input)="updateCta('fr', 'title', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-sm text-white"
              />
              <input
                type="text"
                [value]="cfg.cta.fr.buttonLabel"
                (input)="updateCta('fr', 'buttonLabel', $any($event.target).value)"
                class="w-full px-3.5 py-2 rounded-lg bg-[#090A0F] border border-white/10 text-xs text-white"
              />
            </div>
          </div>
        </section>
      }
    </div>
  `,
})
export class AdminHomepagePage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly store = inject(CmsStore);
  readonly hp = signal<HomepageConfig | null>(null);
  readonly saving = signal(false);
  readonly notice = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    const cfg = await this.api.getConfig<HomepageConfig>('homepage');
    const order = [...(cfg.sectionsOrder || [])].filter((s) => s.id !== 'insights');
    if (!order.some((s) => s.id === 'partners')) {
      order.push({id: 'partners', visible: true, order: 2});
    }
    if (!order.some((s) => s.id === 'reviews')) {
      order.push({id: 'reviews', visible: true, order: 10});
    }
    cfg.sectionsOrder = order.sort((a, b) => a.order - b.order);
    this.hp.set(cfg);
  }

  toggleSection(id: string): void {
    this.hp.update((curr) => {
      if (!curr) return curr;
      return {
        ...curr,
        sectionsOrder: curr.sectionsOrder.map((s) =>
          s.id === id ? {...s, visible: !s.visible} : s,
        ),
      };
    });
  }

  moveSection(index: number, delta: -1 | 1): void {
    this.hp.update((curr) => {
      if (!curr) return curr;
      const arr = [...curr.sectionsOrder];
      const target = index + delta;
      if (target < 0 || target >= arr.length) return curr;
      const tmp = arr[index];
      arr[index] = arr[target];
      arr[target] = tmp;
      return {
        ...curr,
        sectionsOrder: arr.map((item, idx) => ({...item, order: idx + 1})),
      };
    });
  }

  updateHeroImage(val: string): void {
    this.hp.update((c) => (c ? {...c, hero: {...c.hero, image: val}} : c));
  }

  updateHeroText(
    lang: 'en' | 'fr',
    field: 'title' | 'description' | 'primaryCta' | 'secondaryCta',
    val: string,
  ): void {
    this.hp.update((c) =>
      c
        ? {
            ...c,
            hero: {
              ...c.hero,
              [lang]: {...c.hero[lang], [field]: val},
            },
          }
        : c,
    );
  }

  updateIntro(lang: 'en' | 'fr', field: 'title' | 'body', val: string): void {
    this.hp.update((c) =>
      c
        ? {
            ...c,
            intro: {...c.intro, [lang]: {...c.intro[lang], [field]: val}},
          }
        : c,
    );
  }

  updateCta(lang: 'en' | 'fr', field: 'title' | 'buttonLabel', val: string): void {
    this.hp.update((c) =>
      c
        ? {
            ...c,
            cta: {...c.cta, [lang]: {...c.cta[lang], [field]: val}},
          }
        : c,
    );
  }

  async save(): Promise<void> {
    const cfg = this.hp();
    if (!cfg) return;
    this.saving.set(true);
    this.notice.set(null);
    try {
      await this.api.updateConfig('homepage', cfg);
      await this.store.loadBootstrap(true);
      this.notice.set('Homepage configuration saved and published.');
    } finally {
      this.saving.set(false);
    }
  }
}
