import {isPlatformBrowser} from '@angular/common';
import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  PLATFORM_ID,
} from '@angular/core';

@Directive({
  selector: '[appSpotlight]',
  host: {
    class: 'spotlight-card',
  },
})
export class SpotlightDirective {
  readonly spotlightColor = input<string>('rgba(168, 121, 255, 0.14)');

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      if (!window.matchMedia('(hover: hover)').matches) return;

      const node = this.el.nativeElement;
      const color = this.spotlightColor();
      if (color) {
        node.style.setProperty('--spot-color', color);
      }

      let rafId = 0;
      const onPointerMove = (e: PointerEvent) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = node.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          node.style.setProperty('--spot-x', `${x}px`);
          node.style.setProperty('--spot-y', `${y}px`);
        });
      };

      node.addEventListener('pointermove', onPointerMove, {passive: true});
      this.destroyRef.onDestroy(() => {
        if (rafId) cancelAnimationFrame(rafId);
        node.removeEventListener('pointermove', onPointerMove);
      });
    });
  }
}
