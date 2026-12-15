import { Component } from '@angular/core';
import { SearchBoxBase } from '../search-box.base';

@Component({
  standalone: false,
  selector: 'app-mobile-search-box',
  templateUrl: './mobile-search-box.component.html',
  styleUrl: './mobile-search-box.component.scss',
})
export class MobileSearchBoxComponent extends SearchBoxBase {}
