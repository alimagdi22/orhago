import { Component } from '@angular/core';
import { PricePanalBase } from './price-panal.base';

@Component({
  standalone: false,
  selector: 'app-price-panal',
  templateUrl: './price-panal.component.html',
  styleUrl: './price-panal.component.scss',
})
export class PricePanalComponent extends PricePanalBase {}
