import { Component } from '@angular/core';
import { HotelsBookingBase } from '../hotels-booking.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotels-booking',
  templateUrl: './mobile-hotels-booking.component.html',
  styleUrl: './mobile-hotels-booking.component.scss',
})
export class MobileHotelsBookingComponent extends HotelsBookingBase {}
