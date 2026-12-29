import { afterNextRender, Component, DestroyRef, inject } from '@angular/core';
import { HeaderComponent } from './layout/header/header';
import { FooterComponent } from './layout/footer/footer';
import { HeroComponent } from './features/hero/hero';
import { QuickLinksComponent } from './features/quick-links/quick-links';
import { FitnessComponent } from './features/fitness/fitness';
import { CombatIntroComponent } from './features/combat-intro/combat-intro';
import { DisciplinesComponent } from './features/disciplines/disciplines';
import { ScheduleComponent } from './features/schedule/schedule';
import { TeamComponent } from './features/team/team';
import { LocationsComponent } from './features/locations/locations';
import { FaqComponent } from './features/faq/faq';
import { ContactComponent } from './features/contact/contact';
import { ActivityDialogComponent } from './shared/activity-dialog/activity-dialog';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    QuickLinksComponent,
    FitnessComponent,
    CombatIntroComponent,
    DisciplinesComponent,
    ScheduleComponent,
    TeamComponent,
    LocationsComponent,
    FaqComponent,
    ContactComponent,
    ActivityDialogComponent,
  ],
  templateUrl: './app.html',
  styles: [':host { display: block; }'],
  preserveWhitespaces: true,
})
export class AppComponent {
  private readonly destroyRef = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      if (
        !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        'IntersectionObserver' in window
      ) {
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries)
              if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
              }
          },
          { threshold: 0.08 },
        );
        document
          .querySelectorAll('.section-head,.gym-hours,.location,.faq-layout,.contact-layout')
          .forEach((element) => {
            element.classList.add('reveal');
            observer.observe(element);
          });
        this.destroyRef.onDestroy(() => observer.disconnect());
      }
      const hash = location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    });
  }
}
