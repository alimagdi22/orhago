import { Component } from '@angular/core';
import { FlightBookingBase } from './flight-booking.base';

@Component({
  standalone: false,
  selector: 'app-flight-booking',
  templateUrl: './flight-booking.component.html',
  styleUrl: './flight-booking.component.scss',
})
export class FlightBookingComponent extends FlightBookingBase {}
