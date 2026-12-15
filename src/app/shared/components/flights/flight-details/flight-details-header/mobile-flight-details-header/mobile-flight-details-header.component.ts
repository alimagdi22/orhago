import { Component } from '@angular/core';
import { FlightDetailsHeaderBase } from '../flight-details-header.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-details-header',
  templateUrl: './mobile-flight-details-header.component.html',
  styleUrl: './mobile-flight-details-header.component.scss',
})
export class MobileFlightDetailsHeaderComponent extends FlightDetailsHeaderBase {}
