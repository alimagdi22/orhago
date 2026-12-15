import { Component } from '@angular/core';
import { FlightCardBase } from '../flight-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-booking-flight-card',
  templateUrl: './mobile-booking-flight-card.component.html',
  styleUrl: './mobile-booking-flight-card.component.scss',
})
export class MobileBookingFlightCardComponent extends FlightCardBase {}
