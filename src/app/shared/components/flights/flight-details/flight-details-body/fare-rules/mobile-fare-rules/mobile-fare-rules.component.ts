import { Component } from '@angular/core';
import { FareRulesBase } from '../fare-rules.base';

@Component({
  standalone: false,
  selector: 'app-mobile-fare-rules',
  templateUrl: './mobile-fare-rules.component.html',
  styleUrl: './mobile-fare-rules.component.scss',
})
export class MobileFareRulesComponent extends FareRulesBase {}
