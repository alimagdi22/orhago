import { Component } from '@angular/core';
import { FareSelectionBase } from '../fare-selection.base';

@Component({
  standalone: false,
  selector: 'app-mobile-fare-selection',
  templateUrl: './mobile-fare-selection.component.html',
  styleUrl: './mobile-fare-selection.component.scss',
})
export class MobileFareSelectionComponent extends FareSelectionBase {}
