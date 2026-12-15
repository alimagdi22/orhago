import { Component } from '@angular/core';
import { HotelsConfirmationBase } from '../hotels-confirmation.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotels-confirmation',
  templateUrl: './mobile-hotels-confirmation.component.html',
  styleUrl: './mobile-hotels-confirmation.component.scss',
})
export class MobileHotelsConfirmationComponent extends HotelsConfirmationBase {}
