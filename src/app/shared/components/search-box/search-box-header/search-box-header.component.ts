import { Component } from '@angular/core';
import { SearchBoxHeaderBase } from './search-box-header.base';

@Component({
  standalone: false,
  selector: 'app-search-box-header',
  templateUrl: './search-box-header.component.html',
  styleUrl: './search-box-header.component.scss',
})
export class SearchBoxHeaderComponent extends SearchBoxHeaderBase {}
