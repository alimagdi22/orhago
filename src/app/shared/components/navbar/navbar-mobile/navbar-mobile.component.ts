import { Component } from '@angular/core';
import { NavbarBase } from '../navbar.base';

@Component({
  standalone: false,
  selector: 'app-navbar-mobile',
  templateUrl: './navbar-mobile.component.html',
  styleUrl: './navbar-mobile.component.scss',
})
export class NavbarMobileComponent extends NavbarBase {}
