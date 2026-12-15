import { Component } from '@angular/core';
import { ItineraryBase } from '../itinerary.base';

@Component({
  standalone: false,
  selector: 'app-mobile-itinerary',
  templateUrl: './mobile-itinerary.component.html',
  styleUrl: './mobile-itinerary.component.scss',
})
export class MobileItineraryComponent extends ItineraryBase {}
