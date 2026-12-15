import { Component } from '@angular/core';
import { FareSelectionBase } from './fare-selection.base';

@Component({
  standalone: false,
  selector: 'app-fare-selection',
  templateUrl: './fare-selection.component.html',
  styleUrl: './fare-selection.component.scss',
})
export class FareSelectionComponent extends FareSelectionBase {}
