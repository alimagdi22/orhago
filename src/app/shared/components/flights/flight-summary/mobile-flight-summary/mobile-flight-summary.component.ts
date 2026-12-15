import { Component } from '@angular/core';
import { FlightSummaryBase } from '../flight-summary.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-summary',
  templateUrl: './mobile-flight-summary.component.html',
  styleUrl: './mobile-flight-summary.component.scss',
})
export class MobileFlightSummaryComponent extends FlightSummaryBase {}
