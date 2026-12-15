import { Component } from '@angular/core';
import { ItineraryBase } from './itinerary.base';

@Component({
  standalone: false,
  selector: 'app-itinerary',
  templateUrl: './itinerary.component.html',
  styleUrl: './itinerary.component.scss',
})
export class ItineraryComponent extends ItineraryBase {}
