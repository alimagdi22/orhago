import { Component } from '@angular/core';
import { HomeBase } from './home.base';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent extends HomeBase {}
