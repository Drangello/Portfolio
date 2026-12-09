import { afterNextRender, Component, DestroyRef, ElementRef, inject, NgZone } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-meine-werke',
  imports: [TranslatePipe],
  templateUrl: './meine-werke.html',
  styleUrl: './meine-werke.scss',
})
export class MeineWerke {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => {
      if (typeof IntersectionObserver === 'undefined' ||
          !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

      const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.add('project-enter');
        }
      });
      this.destroyRef.onDestroy(() => observer.disconnect());
      for (const card of this.host.nativeElement.querySelectorAll('.project')) observer.observe(card);
    }));
  }
}
