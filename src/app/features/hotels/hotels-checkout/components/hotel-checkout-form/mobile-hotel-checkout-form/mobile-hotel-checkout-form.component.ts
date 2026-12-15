import { Component } from '@angular/core';
import { HotelCheckoutFormBase } from '../hotel-checkout-form.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-checkout-form',
  templateUrl: './mobile-hotel-checkout-form.component.html',
  styleUrl: './mobile-hotel-checkout-form.component.scss',
})
export class MobileHotelCheckoutFormComponent extends HotelCheckoutFormBase {}
