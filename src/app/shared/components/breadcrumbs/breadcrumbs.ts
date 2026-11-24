import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {I18nService} from '../../../core/services/i18n';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  template: `
    <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-white/55 mb-6 flex-wrap">
      <a [routerLink]="i18n.link('/')" class="hover:text-white transition-colors">
        {{ i18n.dict().common.breadcrumbsHome }}
      </a>
      @for (item of items(); track item.label) {
        <span aria-hidden="true" class="text-white/30">/</span>
        @if (item.path) {
          <a [routerLink]="i18n.link(item.path)" class="hover:text-white transition-colors">
            {{ item.label }}
          </a>
        } @else {
          <span class="text-white/85 truncate max-w-[32ch]">{{ item.label }}</span>
        }
      }
    </nav>
  `,
})
export class Breadcrumbs {
  readonly i18n = inject(I18nService);
  readonly items = input<BreadcrumbItem[]>([]);
}
