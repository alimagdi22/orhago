import { Component } from '@angular/core';
import { FlightDealsBase } from '../flight-deals.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-deals',
  templateUrl: './mobile-flight-deals.component.html',
  styleUrl: './mobile-flight-deals.component.scss',
})
export class MobileFlightDealsComponent extends FlightDealsBase {}
