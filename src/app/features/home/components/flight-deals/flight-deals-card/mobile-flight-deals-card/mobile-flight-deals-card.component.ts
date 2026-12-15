import { Component } from '@angular/core';
import { FlightDealsCardBase } from '../flight-deals-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-deals-card',
  templateUrl: './mobile-flight-deals-card.component.html',
  styleUrl: './mobile-flight-deals-card.component.scss',
})
export class MobileFlightDealsCardComponent extends FlightDealsCardBase {}
