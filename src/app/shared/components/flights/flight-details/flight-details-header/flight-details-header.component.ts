import { Component } from '@angular/core';
import { FlightDetailsHeaderBase } from './flight-details-header.base';

@Component({
  standalone: false,
  selector: 'app-flight-details-header',
  templateUrl: './flight-details-header.component.html',
  styleUrl: './flight-details-header.component.scss',
})
export class FlightDetailsHeaderComponent extends FlightDetailsHeaderBase {}
