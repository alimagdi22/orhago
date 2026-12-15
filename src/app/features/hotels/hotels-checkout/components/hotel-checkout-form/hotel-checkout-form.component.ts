import { Component } from '@angular/core';
import { HotelCheckoutFormBase } from './hotel-checkout-form.base';

@Component({
  standalone: false,
  selector: 'app-hotel-checkout-form',
  templateUrl: './hotel-checkout-form.component.html',
  styleUrl: './hotel-checkout-form.component.scss',
})
export class HotelCheckoutFormComponent extends HotelCheckoutFormBase {}
