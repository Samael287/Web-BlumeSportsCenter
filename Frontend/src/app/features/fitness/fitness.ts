import { Component, signal, computed } from '@angular/core';
import { FITNESS_ACTIVITIES } from '../../core/data/activities.data';
import { ActivityCardComponent } from '../../shared/activity-card/activity-card';
@Component({
  selector: 'section[appFitness]',
  standalone: true,
  templateUrl: './fitness.html',
  preserveWhitespaces: true,
  imports: [ActivityCardComponent],
})
export class FitnessComponent {
  readonly filters = [
    { id: 'all', label: 'Todo' },
    { id: 'sala', label: 'Salas' },
    { id: 'clase', label: 'Actividades dirigidas' },
  ] as const;
  readonly filter = signal<'all' | 'sala' | 'clase'>('all');
  readonly activities = computed(() =>
    FITNESS_ACTIVITIES.filter((item) => this.filter() === 'all' || item.category === this.filter()),
  );
}
