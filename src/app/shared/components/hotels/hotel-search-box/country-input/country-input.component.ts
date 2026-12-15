import { Component } from '@angular/core';
import { CountryInputBase } from './country-input.base';

@Component({
  standalone: false,
  selector: 'app-country-input',
  templateUrl: './country-input.component.html',
  styleUrls: ['./country-input.component.scss']
})
export class CountryInputComponent extends CountryInputBase {}
