import { Component, inject } from '@angular/core';
import { SITE_BY_ID, mapLink } from '../../core/data/sites.data';
import { SiteId } from '../../core/models/gym.models';
import { GymUiService } from '../../core/services/gym-ui.service';
@Component({
  selector: 'section[appLocations]',
  standalone: true,
  templateUrl: './locations.html',
  preserveWhitespaces: true,
})
export class LocationsComponent {
  readonly sites = SITE_BY_ID;
  readonly mapLink = mapLink;
  private readonly ui = inject(GymUiService);
  contact(site: SiteId): void {
    this.ui.contact(site);
  }
}
