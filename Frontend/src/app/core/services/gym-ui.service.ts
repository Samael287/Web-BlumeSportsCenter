import { Injectable, signal } from '@angular/core';
import {
  Activity,
  ContactRequest,
  DetailRequest,
  ScheduleRequest,
  SelectedSession,
  SiteId,
} from '../models/gym.models';

/** Coordinates actions across sections; no persistence or network requests. */
@Injectable({ providedIn: 'root' })
export class GymUiService {
  private readonly detailState = signal<DetailRequest | null>(null);
  private readonly contactState = signal<ContactRequest | null>(null);
  private readonly scheduleState = signal<ScheduleRequest | null>(null);
  readonly detail = this.detailState.asReadonly();
  readonly contactRequest = this.contactState.asReadonly();
  readonly scheduleRequest = this.scheduleState.asReadonly();

  openDetail(activity: Activity, session?: SelectedSession): void {
    this.detailState.set({ activity, session });
  }
  closeDetail(): void {
    this.detailState.set(null);
  }
  contact(site: SiteId, activity?: string): void {
    this.contactState.set({ site, activity });
  }
  schedule(site: SiteId, activity: Activity): void {
    this.scheduleState.set({ site, activity });
  }
}
