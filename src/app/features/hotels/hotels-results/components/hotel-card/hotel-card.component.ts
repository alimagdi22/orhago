import { Component } from '@angular/core';
import { hotel } from 'rp-hotels-ui';
import { HotelCardBase } from './hotel-card.base';

@Component({
  standalone: false,
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.scss'
})
export class HotelCardComponent extends HotelCardBase {}
