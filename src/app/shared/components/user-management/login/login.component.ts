import { Component } from '@angular/core';
import { LoginBase } from './login.base';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent extends LoginBase {}
