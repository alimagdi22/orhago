import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HotelDateInputBase } from './hotel-date-input.base';

@Component({
  standalone: false,
  selector: 'app-hotel-date-input',
  templateUrl: './hotel-date-input.component.html',
  styleUrls: ['./hotel-date-input.component.scss'],
  providers: [DatePipe]
})
export class HotelDateInputComponent extends HotelDateInputBase {}
