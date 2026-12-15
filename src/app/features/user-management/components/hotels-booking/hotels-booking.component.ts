import { Component } from '@angular/core';
import { HotelsBookingBase } from './hotels-booking.base';

@Component({
  standalone: false,
  selector: 'app-hotels-booking',
  templateUrl: './hotels-booking.component.html',
  styleUrl: './hotels-booking.component.scss',
})
export class HotelsBookingComponent extends HotelsBookingBase {}
