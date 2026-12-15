import { Component } from '@angular/core';
import { HotelCheckoutPreviewBase } from '../hotel-checkout-preview.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-checkout-preview',
  templateUrl: './mobile-hotel-checkout-preview.component.html',
  styleUrl: './mobile-hotel-checkout-preview.component.scss',
})
export class MobileHotelCheckoutPreviewComponent extends HotelCheckoutPreviewBase {}
