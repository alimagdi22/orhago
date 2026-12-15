import { Component } from '@angular/core';
import { LoginBase } from '../login.base';

@Component({
  standalone: false,
  selector: 'app-login-mobile',
  templateUrl: './login-mobile.component.html',
  styleUrl: './login-mobile.component.scss',
})
export class LoginMobileComponent extends LoginBase {}
