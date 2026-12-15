import { Component } from '@angular/core';
import { FlightCardBase } from './flight-card.base';

@Component({
  standalone: false,
  selector: 'app-flight-card',
  templateUrl: './flight-card.component.html',
  styleUrls: ['./flight-card.component.scss'],
})
export class FlightCardComponent extends FlightCardBase {}
