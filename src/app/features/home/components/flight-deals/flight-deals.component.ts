import { Component } from '@angular/core';
import { FlightDealsBase } from './flight-deals.base';

@Component({
  standalone: false,
  selector: 'app-flight-deals',
  templateUrl: './flight-deals.component.html',
  styleUrl: './flight-deals.component.scss',
})
export class FlightDealsComponent extends FlightDealsBase {}
