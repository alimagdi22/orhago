import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HotelDateInputBase } from '../hotel-date-input.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-date-input',
  templateUrl: './mobile-hotel-date-input.component.html',
  styleUrl: './mobile-hotel-date-input.component.scss',
  providers: [DatePipe]
})
export class MobileHotelDateInputComponent extends HotelDateInputBase {}
