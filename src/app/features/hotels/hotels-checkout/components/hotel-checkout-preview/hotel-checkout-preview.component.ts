import { Component } from '@angular/core';
import { HotelCheckoutPreviewBase } from './hotel-checkout-preview.base';

@Component({
  standalone: false,
  selector: 'app-hotel-checkout-preview',
  templateUrl: './hotel-checkout-preview.component.html',
  styleUrl: './hotel-checkout-preview.component.scss',
})
export class HotelCheckoutPreviewComponent extends HotelCheckoutPreviewBase {}
