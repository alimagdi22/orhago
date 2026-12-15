import { Component } from '@angular/core';
import { PricePanalBase } from '../price-panal.base';

@Component({
  standalone: false,
  selector: 'app-mobile-price-panal',
  templateUrl: './mobile-price-panal.component.html',
  styleUrl: './mobile-price-panal.component.scss',
})
export class MobilePricePanalComponent extends PricePanalBase {}
