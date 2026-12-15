import { Component } from '@angular/core';
import { hotel } from 'rp-hotels-ui';
import { HotelCardBase } from '../hotel-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-card',
  templateUrl: './mobile-hotel-card.component.html',
  styleUrl: './mobile-hotel-card.component.scss'
})
export class MobileHotelCardComponent extends HotelCardBase {}
