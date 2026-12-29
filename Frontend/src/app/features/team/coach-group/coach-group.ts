import { Component, input } from '@angular/core';
import { Coach } from '../../../core/models/gym.models';
import { CoachCardComponent } from '../coach-card/coach-card';

@Component({
  selector: 'section[appCoachGroup]',
  standalone: true,
  imports: [CoachCardComponent],
  templateUrl: './coach-group.html',
  preserveWhitespaces: true,
})
export class CoachGroupComponent {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly members = input.required<Coach[]>();
}
