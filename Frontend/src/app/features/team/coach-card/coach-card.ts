import { Component, input } from '@angular/core';
import { Coach } from '../../../core/models/gym.models';

@Component({
  selector: 'article[appCoachCard]',
  standalone: true,
  templateUrl: './coach-card.html',
  preserveWhitespaces: true,
})
export class CoachCardComponent {
  readonly coach = input.required<Coach>();
}
