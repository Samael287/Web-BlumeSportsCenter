import { Component, signal, afterNextRender, inject, DestroyRef } from '@angular/core';

@Component({
  selector: 'header[appHeader]',
  standalone: true,
  templateUrl: './header.html',
  preserveWhitespaces: true,
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
  readonly active = signal('');
  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) this.active.set(entry.target.id);
        },
        { rootMargin: '-20% 0px -65% 0px' },
      );
      for (const id of ['inicio', 'fitness', 'nak-muay', 'horarios', 'equipo', 'sedes']) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
  private readonly destroyRef = inject(DestroyRef);
}
