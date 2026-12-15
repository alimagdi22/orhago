import { Component } from '@angular/core';
import { HomeBase } from '../home.base';

@Component({
  standalone: false,
  selector: 'app-mobile-home',
  templateUrl: './mobile-home.component.html',
  styleUrl: './mobile-home.component.scss',
})
export class MobileHomeComponent extends HomeBase {}
