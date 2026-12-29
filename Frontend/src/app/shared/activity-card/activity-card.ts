import { Component, input, computed, inject } from '@angular/core';
import { Activity } from '../../core/models/gym.models';
import { photoClass } from '../../core/data/activities.data';
import { GymUiService } from '../../core/services/gym-ui.service';
@Component({
  selector: 'article[appActivityCard]',
  standalone: true,
  templateUrl: './activity-card.html',
  preserveWhitespaces: true,
})
export class ActivityCardComponent {
  readonly activity = input.required<Activity>();
  readonly combat = computed(() => this.activity().category === 'combat');
  readonly photoClass = photoClass;
  private readonly ui = inject(GymUiService);
  open(): void {
    this.ui.openDetail(this.activity());
  }
}
