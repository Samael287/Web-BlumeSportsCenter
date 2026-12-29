import { Component, computed, effect, ElementRef, inject, signal } from '@angular/core';
import { ACTIVITY_ATTRIBUTES, photoClass } from '../../core/data/activities.data';
import { DAYS } from '../../core/data/schedule.data';
import { SITE_BY_ID } from '../../core/data/sites.data';
import { SiteId } from '../../core/models/gym.models';
import { GymUiService } from '../../core/services/gym-ui.service';

@Component({
  selector: 'dialog[appActivityDialog]',
  standalone: true,
  templateUrl: './activity-dialog.html',
  preserveWhitespaces: true,
  host: {
    '[class.combat-dialog]': 'combat()',
    '(click)': 'onBackdrop($event)',
    '(close)': 'onClose()',
  },
})
export class ActivityDialogComponent {
  private readonly ui = inject(GymUiService);
  private readonly element = inject<ElementRef<HTMLDialogElement>>(ElementRef);
  readonly detail = this.ui.detail;
  readonly combat = computed(() => this.detail()?.activity.category === 'combat');
  readonly photoClass = photoClass;
  readonly attrs = ACTIVITY_ATTRIBUTES;
  readonly days = DAYS;
  readonly siteInfo = SITE_BY_ID;
  readonly chosen = signal<SiteId>('bsc');

  constructor() {
    effect(() => {
      const request = this.detail();
      const dialog = this.element.nativeElement;
      if (request) {
        this.chosen.set(
          request.session?.site ?? (request.activity.category === 'combat' ? 'club' : 'bsc'),
        );
        if (!dialog.open) dialog.showModal();
      } else if (dialog.open) dialog.close();
    });
  }
  onBackdrop(event: MouseEvent): void {
    if (event.target === this.element.nativeElement) this.element.nativeElement.close();
  }
  onClose(): void {
    this.ui.closeDetail();
  }
  changeSite(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'club' || value === 'top') this.chosen.set(value);
  }
  contact(): void {
    const request = this.detail();
    if (!request) return;
    const label =
      request.activity.name +
      (request.session
        ? ' (' + DAYS[request.session.day] + ' a las ' + request.session.time + ')'
        : '');
    this.element.nativeElement.close();
    this.ui.contact(this.chosen(), label);
  }
  schedule(): void {
    const request = this.detail();
    if (!request) return;
    this.element.nativeElement.close();
    this.ui.schedule(this.chosen(), request.activity);
  }
}
