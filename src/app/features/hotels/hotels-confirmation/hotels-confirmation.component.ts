import { Component } from '@angular/core';
import { HotelsConfirmationBase } from './hotels-confirmation.base';

@Component({
  standalone: false,
  selector: 'app-hotels-confirmation',
  templateUrl: './hotels-confirmation.component.html',
  styleUrl: './hotels-confirmation.component.scss',
})
export class HotelsConfirmationComponent extends HotelsConfirmationBase {}
