import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-media-image',
  imports: [MatIconModule],
  host: {
    class: 'block w-full h-full',
  },
  template: `
    <div class="relative w-full h-full overflow-hidden bg-[#12131B]">
      @if (!failed() && src()) {
        <img
          [src]="src()"
          [alt]="alt()"
          [class]="imgClass()"
          referrerpolicy="no-referrer"
          loading="lazy"
          (error)="failed.set(true)"
        />
      } @else {
        <div
          class="w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-gradient-to-br from-[#191923] via-[#10121B] to-[#090A0F] text-white/50"
        >
          <mat-icon class="text-[#A879FF]/70">layers</mat-icon>
          <span class="text-xs text-center max-w-[20ch] truncate">{{ alt() || 'Synkron IS' }}</span>
        </div>
      }
    </div>
  `,
})
export class MediaImage {
  readonly src = input<string>('');
  readonly alt = input<string>('');
  readonly imgClass = input<string>('w-full h-full object-cover');
  readonly failed = signal<boolean>(false);
}
