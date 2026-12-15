import { Component } from '@angular/core';
import { MainButtonBase } from '../main-button.base';

@Component({
  standalone: false,
  selector: 'app-mobile-main-button',
  templateUrl: './mobile-main-button.component.html',
  styleUrl: './mobile-main-button.component.scss',
})
export class MobileMainButtonComponent extends MainButtonBase {}
