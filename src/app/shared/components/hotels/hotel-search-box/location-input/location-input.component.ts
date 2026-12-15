import { Component } from '@angular/core';
import { LocationInputBase } from './location-input.base';

@Component({
  standalone: false,
  selector: 'app-location-input',
  templateUrl: './location-input.component.html',
  styleUrls: ['./location-input.component.scss']
})
export class LocationInputComponent extends LocationInputBase {}
