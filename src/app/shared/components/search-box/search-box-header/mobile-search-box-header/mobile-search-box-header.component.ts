import { Component } from '@angular/core';
import { SearchBoxHeaderBase } from '../search-box-header.base';

@Component({
  standalone: false,
  selector: 'app-mobile-search-box-header',
  templateUrl: './mobile-search-box-header.component.html',
  styleUrl: './mobile-search-box-header.component.scss',
})
export class MobileSearchBoxHeaderComponent extends SearchBoxHeaderBase {}
