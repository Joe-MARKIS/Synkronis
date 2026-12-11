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
  selector: '[appReveal]',
})
export class RevealDirective {
  readonly revealDelay = input<number>(0);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const node = this.el.nativeElement;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        node.classList.add('reveal-visible');
        return;
      }

      const delay = this.revealDelay();
      if (delay > 0) {
        node.style.transitionDelay = `${delay}ms`;
      }

      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;

      // Elements already inside or above the initial viewport stay visible immediately
      if (rect.top <= viewportH * 0.94) {
        node.classList.add('reveal-visible');
        return;
      }

      node.classList.add('reveal-pending');

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.remove('reveal-pending');
              node.classList.add('reveal-visible');
              observer.disconnect();
              break;
            }
          }
        },
        {threshold: 0.05, rootMargin: '0px 0px -28px 0px'},
      );

      observer.observe(node);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
