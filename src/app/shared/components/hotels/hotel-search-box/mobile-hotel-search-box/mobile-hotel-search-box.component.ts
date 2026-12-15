import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HotelSearchBoxBase } from '../hotel-search-box.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-search-box',
  templateUrl: './mobile-hotel-search-box.component.html',
  styleUrl: './mobile-hotel-search-box.component.scss',
  providers: [DatePipe]
})
export class MobileHotelSearchBoxComponent extends HotelSearchBoxBase {}
