import { Component, input } from '@angular/core';
import { Session } from '../../../core/models/gym.models';

@Component({
  selector: 'button[appSessionCard]',
  standalone: true,
  templateUrl: './session-card.html',
  preserveWhitespaces: true,
})
export class SessionCardComponent {
  readonly session = input.required<Session>();
}
