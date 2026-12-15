import { Component } from '@angular/core';
import { FlightBookingBase } from '../flight-booking.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-booking',
  templateUrl: './mobile-flight-booking.component.html',
  styleUrl: './mobile-flight-booking.component.scss',
})
export class MobileFlightBookingComponent extends FlightBookingBase {}
