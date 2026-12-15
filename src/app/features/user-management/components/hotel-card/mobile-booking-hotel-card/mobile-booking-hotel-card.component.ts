import { Component } from '@angular/core';
import { HotelCardBase } from '../hotel-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-booking-hotel-card',
  templateUrl: './mobile-booking-hotel-card.component.html',
  styleUrl: './mobile-booking-hotel-card.component.scss',
})
export class MobileBookingHotelCardComponent extends HotelCardBase {}
