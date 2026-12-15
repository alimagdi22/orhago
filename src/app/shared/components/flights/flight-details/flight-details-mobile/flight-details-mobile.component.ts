import { Component } from '@angular/core';
import { FlightDetailsBase } from '../flight-details.base';

@Component({
  standalone: false,
  selector: 'app-flight-details-mobile',
  templateUrl: './flight-details-mobile.component.html',
  styleUrl: './flight-details-mobile.component.scss',
})
export class FlightDetailsMobileComponent extends FlightDetailsBase {}
