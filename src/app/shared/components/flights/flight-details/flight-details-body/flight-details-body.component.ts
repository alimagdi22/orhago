import { SharedService } from '../../../../shared.service';
import { Component, inject } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-flight-details-body',
  templateUrl: './flight-details-body.component.html',
  styleUrl: './flight-details-body.component.scss',
})
export class FlightDetailsBodyComponent {
  sharedService = inject(SharedService);
  links = [
    { id: 'tab1', title: 'Itinerary' },
    { id: 'tab2', title: 'Fare Rules' },
    { id: 'tab3', title: 'Baggage' },
  ];
  activeLink = this.links[0];

  trackByFn(index: number, item: any): string {
    return item.id;
  }
}
