import { Component } from '@angular/core';
import { COMBAT_ACTIVITIES } from '../../core/data/activities.data';
import { ActivityCardComponent } from '../../shared/activity-card/activity-card';
@Component({
  selector: 'section[appDisciplines]',
  standalone: true,
  templateUrl: './disciplines.html',
  preserveWhitespaces: true,
  imports: [ActivityCardComponent],
})
export class DisciplinesComponent {
  readonly activities = COMBAT_ACTIVITIES;
}
