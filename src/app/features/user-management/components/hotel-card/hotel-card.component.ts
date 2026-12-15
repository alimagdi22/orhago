import { Component } from '@angular/core';
import { HotelCardBase } from './hotel-card.base';

@Component({
  standalone: false,
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrls: ['./hotel-card.component.scss'],
})
export class HotelCardComponent extends HotelCardBase {}
