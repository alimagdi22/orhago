import { SharedService } from '../../../../../../shared/shared.service';
import { Component, Input, inject } from '@angular/core';
import { AIR_ITINERARIES_DEFAULT, IAirItinerary } from 'rp-travel-ui';

@Component({
  standalone: false,
  selector: 'app-flight-card-panals',
  templateUrl: './flight-card-panals.component.html',
  styleUrl: './flight-card-panals.component.scss',
})
export class FlightCardPanalsComponent {
  sharedService = inject(SharedService);
  @Input() airItinerary: IAirItinerary = AIR_ITINERARIES_DEFAULT;
  @Input() selectable = true;
}
