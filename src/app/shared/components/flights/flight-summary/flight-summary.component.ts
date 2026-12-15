import { Component } from '@angular/core';
import { FlightSummaryBase } from './flight-summary.base';

@Component({
  standalone: false,
  selector: 'app-flight-summary',
  templateUrl: './flight-summary.component.html',
  styleUrl: './flight-summary.component.scss',
})
export class FlightSummaryComponent extends FlightSummaryBase {}
