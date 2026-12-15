import { Component } from '@angular/core';
import { NavbarBase } from './navbar.base';

@Component({
  standalone: false,
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent extends NavbarBase {}
