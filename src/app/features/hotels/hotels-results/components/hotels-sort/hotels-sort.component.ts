import { Component, inject, OnInit } from '@angular/core';
import { HotelResultsService } from 'rp-hotels-ui';

@Component({
  standalone: false,
  selector: 'app-hotels-sort',
  templateUrl: './hotels-sort.component.html',
  styleUrl: './hotels-sort.component.scss'
})
export class HotelsSortComponent implements OnInit{
  hotelResults = inject(HotelResultsService);
  sorts = [
    { label: 'hotelFlow.recommended', index: 4 },
    { label: 'hotelFlow.price', index: 0 },
    { label: 'hotelFlow.rating', index: 2 },
  ];
  active = 4;

  ngOnInit(): void {}

  select(index: number) {
    this.active = index;
    this.hotelResults.sorting(index);
  }
}
