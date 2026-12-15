import { Component } from '@angular/core';
import { MainButtonBase } from './main-button.base';

@Component({
  standalone: false,
  selector: 'app-main-button',
  templateUrl: './main-button.component.html',
  styleUrl: './main-button.component.scss',
})
export class MainButtonComponent extends MainButtonBase {}
