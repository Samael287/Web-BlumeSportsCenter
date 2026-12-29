import { Component, computed, effect, inject, signal } from '@angular/core';
import { SiteId, Session } from '../../core/models/gym.models';
import { SITES, SITE_BY_ID, mapLink } from '../../core/data/sites.data';
import { DAYS, SHORT_DAYS, SCHEDULE } from '../../core/data/schedule.data';
import {
  ACTIVITY_COLORS,
  FITNESS_ACTIVITIES,
  COMBAT_ACTIVITIES,
} from '../../core/data/activities.data';
import { GymUiService } from '../../core/services/gym-ui.service';
import { SessionCardComponent } from './session-card/session-card';

@Component({
  selector: 'section[appSchedule]',
  standalone: true,
  imports: [SessionCardComponent],
  templateUrl: './schedule.html',
  preserveWhitespaces: true,
})
export class ScheduleComponent {
  private readonly ui = inject(GymUiService);
  readonly sites = SITES;
  readonly site = signal<SiteId>('bsc');
  readonly selectedSite = computed(() => SITE_BY_ID[this.site()]);
  readonly day = signal(0);
  readonly view = signal<'week' | 'day'>(matchMedia('(max-width:760px)').matches ? 'day' : 'week');
  readonly days = DAYS;
  readonly shortDays = SHORT_DAYS;
  readonly colors = ACTIVITY_COLORS;
  readonly selected = signal<ReadonlySet<string>>(new Set());
  readonly legend = computed(() => [...new Set(SCHEDULE[this.site()].map((s) => s.activity))]);
  readonly activities = computed(() => [...this.legend()].sort());
  readonly mapUrl = computed(() => mapLink(this.site()));
  readonly week = computed(() =>
    DAYS.map((name, day) => ({
      name,
      day,
      sessions: this.sessionsFor(day),
    })),
  );
  readonly count = computed(() =>
    this.view() === 'week'
      ? this.week().reduce((n, d) => n + d.sessions.length, 0)
      : this.week()[this.day()].sessions.length,
  );
  readonly caption = computed(
    () =>
      this.selectedSite().name +
      ' · ' +
      this.count() +
      ' ' +
      (this.count() === 1 ? 'clase' : 'clases') +
      (this.view() === 'week' ? ' en la semana' : ' · ' + DAYS[this.day()]),
  );

  constructor() {
    effect(() => {
      const request = this.ui.scheduleRequest();
      if (!request) return;
      this.site.set(request.site);
      this.selected.set(
        new Set(
          SCHEDULE[request.site].some((s) => s.activity === request.activity.name)
            ? [request.activity.name]
            : [],
        ),
      );
      requestAnimationFrame(() => {
        location.hash = request.activity.category === 'sala' ? 'gym-hours' : 'horarios';
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      });
    });
  }
  selectSite(site: SiteId): void {
    if (this.site() !== site) this.selected.set(new Set());
    this.site.set(site);
  }
  toggleActivity(name: string): void {
    if (name === 'all') {
      this.selected.set(new Set());
      return;
    }
    this.selected.update((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }
  private sessionsFor(day: number): Session[] {
    const selected = this.selected();
    return SCHEDULE[this.site()]
      .filter((s) => s.days.includes(day) && (selected.size === 0 || selected.has(s.activity)))
      .sort((a, b) => a.time.localeCompare(b.time));
  }
  openSession(session: Session, day: number): void {
    const activity = [...FITNESS_ACTIVITIES, ...COMBAT_ACTIVITIES].find(
      (a) => a.name === session.activity,
    );
    if (activity) this.ui.openDetail(activity, { ...session, day, site: this.site() });
  }
}
