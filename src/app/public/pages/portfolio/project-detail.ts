import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {CmsStore} from '../../../core/services/cms-store';
import {I18nService} from '../../../core/services/i18n';
import {Breadcrumbs} from '../../../shared/components/breadcrumbs/breadcrumbs';
import {MediaImage} from '../../../shared/components/media-image/media-image';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-project-detail-page',
  imports: [RouterLink, MatIconModule, Breadcrumbs, MediaImage],
  template: `
    @if (project(); as proj) {
      @let t = proj.translations[i18n.lang()];
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        <!-- 01. Project Hero -->
        <header class="space-y-8">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <app-breadcrumbs
              [items]="[
                {label: i18n.dict().nav.portfolio, path: '/portfolio'},
                {label: t.title}
              ]"
            />
            <button
              type="button"
              (click)="copyShareLink()"
              class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-white/75 border border-white/15 hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <mat-icon class="!text-[16px]">{{ copied() ? 'check' : 'share' }}</mat-icon>
              <span>{{ copied() ? i18n.dict().portfolio.copied : i18n.dict().portfolio.share }}</span>
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p class="text-xs text-white/55">
                {{ proj.category }} · {{ proj.status }} · <span class="font-mono-nums">{{ proj.period }}</span>
              </p>
              <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white headline-balance">
                {{ t.title }}
              </h1>
              <p class="text-base sm:text-lg text-white/70 leading-relaxed">
                {{ t.shortDesc }}
              </p>
              <div class="flex flex-wrap items-center gap-3 pt-2">
                @if (proj.externalUrl) {
                  <a
                    [href]="proj.externalUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent"
                  >
                    <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                    <mat-icon class="!text-[18px]">open_in_new</mat-icon>
                  </a>
                }
                <a
                  [routerLink]="i18n.link('/start-project')"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium btn-subtle-color"
                >
                  <span>{{ i18n.dict().portfolio.ctaButton }}</span>
                  <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
                </a>
              </div>
            </div>
            <div class="lg:col-span-6">
              <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[16/10] lg:h-full">
                <app-media-image [src]="proj.coverImage" [alt]="t.title" />
              </div>
            </div>
          </div>
        </header>

        <!-- 02. Project Overview & 10. Project Information -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
          <div class="lg:col-span-8 space-y-6">
            <div class="space-y-3">
              <h2 class="font-display text-2xl font-semibold text-white">
                02. {{ i18n.dict().portfolio.overview }}
              </h2>
              <p class="text-base text-white/70 leading-relaxed">{{ t.overview }}</p>
            </div>
            <div class="space-y-2">
              <h3 class="font-display text-lg font-semibold text-[#A879FF]">
                {{ i18n.dict().portfolio.objective }}
              </h3>
              <p class="text-sm sm:text-base text-white/70 leading-relaxed">{{ t.objective }}</p>
            </div>
          </div>

          <aside class="lg:col-span-4 surface-card rounded-2xl p-6 space-y-4 self-start">
            <h3 class="font-display text-base font-semibold text-white">
              {{ i18n.dict().portfolio.projectInfo }}
            </h3>
            <dl class="space-y-3 text-sm">
              <div class="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                <dt class="text-white/50">{{ i18n.dict().portfolio.period }}</dt>
                <dd class="font-mono-nums text-white">{{ proj.period }}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                <dt class="text-white/50">{{ i18n.dict().portfolio.type }}</dt>
                <dd class="text-white text-right">{{ t.projectType }}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                <dt class="text-white/50">{{ i18n.dict().portfolio.category }}</dt>
                <dd class="text-white text-right">{{ proj.category }}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                <dt class="text-white/50">{{ i18n.dict().portfolio.role }}</dt>
                <dd class="text-white text-right">{{ t.role }}</dd>
              </div>
              <div class="flex justify-between gap-3">
                <dt class="text-white/50">{{ i18n.dict().portfolio.status }}</dt>
                <dd class="text-[#5C9DFF] font-medium">{{ proj.status }}</dd>
              </div>
            </dl>
          </aside>
        </section>

        <!-- 03. Challenge / 04. Approach / 05. Solution -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/[0.08]">
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              03. {{ i18n.dict().portfolio.challenge }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.challenge }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              04. {{ i18n.dict().portfolio.approach }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.approach }}</p>
          </div>
          <div class="surface-card rounded-2xl p-6 space-y-3">
            <h2 class="font-display text-xl font-semibold text-white">
              05. {{ i18n.dict().portfolio.solution }}
            </h2>
            <p class="text-sm text-white/65 leading-relaxed">{{ t.solution }}</p>
          </div>
        </section>

        <!-- 06. Features & 07. Technologies -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-white/[0.08]">
          <div class="lg:col-span-7 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              06. {{ i18n.dict().portfolio.features }}
            </h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              @for (feat of t.features; track feat) {
                <li class="surface-card rounded-xl p-4 text-sm text-white/80 flex items-start gap-2.5">
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#5C9DFF] shrink-0 mt-0.5">done</mat-icon>
                  <span>{{ feat }}</span>
                </li>
              }
            </ul>
          </div>
          <div class="lg:col-span-5 space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">
              07. {{ i18n.dict().portfolio.technologies }}
            </h2>
            <p class="text-base font-mono-nums text-white/75 leading-relaxed">
              {{ proj.technologies.join(' · ') }}
            </p>
          </div>
        </section>

        <!-- 08. Visual Showcase -->
        @if (proj.gallery.length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              08. {{ i18n.dict().portfolio.visualShowcase }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (img of proj.gallery; track img) {
                <div class="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
                  <app-media-image [src]="img" [alt]="t.title" />
                </div>
              }
            </div>
          </section>
        }

        <!-- 09. Results & Impact -->
        @if (t.results.length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              09. {{ i18n.dict().portfolio.results }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              @for (res of t.results; track res) {
                <div class="surface-card rounded-xl p-6 text-sm text-white/80 leading-relaxed">
                  {{ res }}
                </div>
              }
            </div>
          </section>
        }

        <!-- 11. Related Projects -->
        @if (relatedProjects().length > 0) {
          <section class="space-y-6 pt-12 border-t border-white/[0.08]">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().portfolio.related }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (rel of relatedProjects(); track rel.id) {
                <article
                  class="group surface-card rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-white/25 transition-colors"
                >
                  <div class="flex items-center gap-5">
                    <div class="w-24 h-20 rounded-xl overflow-hidden shrink-0">
                      <app-media-image
                        [src]="rel.coverImage"
                        [alt]="rel.translations[i18n.lang()].title"
                      />
                    </div>
                    <div class="space-y-1 min-w-0">
                      <p class="text-xs text-white/50">{{ rel.category }}</p>
                      <h3 class="font-display text-base font-semibold text-white group-hover:text-[#5C9DFF] truncate">
                        {{ rel.translations[i18n.lang()].title }}
                      </h3>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.08]">
                    @if (rel.externalUrl) {
                      <a
                        [href]="rel.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium btn-subtle-color whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </a>
                    } @else {
                      <span
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white/40 bg-white/[0.04] cursor-not-allowed whitespace-nowrap"
                      >
                        <span>{{ i18n.dict().portfolio.visitExternal }}</span>
                        <mat-icon class="!text-[15px] !w-4 !h-4">open_in_new</mat-icon>
                      </span>
                    }
                    <a
                      [routerLink]="i18n.link('/portfolio/' + rel.slug)"
                      class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-accent whitespace-nowrap"
                    >
                      <span>{{ i18n.dict().portfolio.viewOnPlatform }}</span>
                      <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
                    </a>
                  </div>
                </article>
              }
            </div>
          </section>
        }

        <!-- 12. CTA -->
        <section class="surface-card-elevated rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2">
            <h2 class="font-display text-2xl font-semibold text-white">
              {{ i18n.dict().portfolio.ctaTitle }}
            </h2>
            <p class="text-sm text-white/60">{{ i18n.dict().portfolio.ctaSub }}</p>
          </div>
          <a
            [routerLink]="i18n.link('/start-project')"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-accent whitespace-nowrap"
          >
            <span>{{ i18n.dict().portfolio.ctaButton }}</span>
            <mat-icon class="!text-[18px]">arrow_forward</mat-icon>
          </a>
        </section>
      </article>
    }
  `,
})
export class ProjectDetailPage {
  readonly store = inject(CmsStore);
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);

  readonly copied = signal(false);

  readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') || '')), {
    initialValue: '',
  });

  readonly project = computed(() =>
    this.store.projects().find((p) => p.slug === this.slug()),
  );

  readonly relatedProjects = computed(() => {
    const curr = this.project();
    if (!curr) return [];
    return this.store
      .projects()
      .filter((p) => p.id !== curr.id)
      .slice(0, 2);
  });

  constructor() {
    effect(() => {
      const proj = this.project();
      const lang = this.i18n.lang();
      if (proj) {
        const t = proj.translations[lang];
        this.store.setSeo(t.seoTitle || t.title, t.seoDescription || t.shortDesc);
        this.store.trackPageView(`/${lang}/portfolio/${proj.slug}`, lang, 'project', proj.slug);
      }
    });
  }

  async copyShareLink(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }
}
