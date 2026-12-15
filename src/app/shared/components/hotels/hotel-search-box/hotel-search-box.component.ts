import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HotelSearchBoxBase } from './hotel-search-box.base';

@Component({
  standalone: false,
  selector: 'app-hotel-search-box',
  templateUrl: './hotel-search-box.component.html',
  styleUrls: ['./hotel-search-box.component.scss'],
  providers: [DatePipe]
})
export class HotelSearchBoxComponent extends HotelSearchBoxBase {}
