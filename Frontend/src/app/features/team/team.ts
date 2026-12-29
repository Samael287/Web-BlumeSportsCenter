import { Component, computed, signal } from '@angular/core';
import { TeamSite } from '../../core/models/gym.models';
import { COACHES } from '../../core/data/coaches.data';
import { CoachGroupComponent } from './coach-group/coach-group';

@Component({
  selector: 'section[appTeam]',
  standalone: true,
  imports: [CoachGroupComponent],
  templateUrl: './team.html',
  preserveWhitespaces: true,
})
export class TeamComponent {
  readonly site = signal<TeamSite>('bsc');
  readonly fitness = computed(() =>
    COACHES.filter((c) => c.type === 'fitness' && c.sites.includes(this.site())),
  );
  readonly combat = computed(() =>
    COACHES.filter((c) => c.type === 'combat' && c.sites.includes(this.site())),
  );
}
