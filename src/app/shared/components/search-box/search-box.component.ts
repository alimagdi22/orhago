import { Component } from '@angular/core';
import { SearchBoxBase } from './search-box.base';

@Component({
  standalone: false,
  selector: 'app-search-box',
  templateUrl: './search-box.component.html',
  styleUrl: './search-box.component.scss',
})
export class SearchBoxComponent extends SearchBoxBase {}
