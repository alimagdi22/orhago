import { Component } from '@angular/core';
import { FlightDetailsBase } from './flight-details.base';

@Component({
  standalone: false,
  selector: 'app-flight-details',
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.scss',
})
export class FlightDetailsComponent extends FlightDetailsBase {}
