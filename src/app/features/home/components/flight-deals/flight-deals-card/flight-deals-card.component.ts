import { Component } from '@angular/core';
import { FlightDealsCardBase } from './flight-deals-card.base';

@Component({
  standalone: false,
  selector: 'app-flight-deals-card',
  templateUrl: './flight-deals-card.component.html',
  styleUrl: './flight-deals-card.component.scss',
})
export class FlightDealsCardComponent extends FlightDealsCardBase {}
