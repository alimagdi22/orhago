import { Component } from '@angular/core';
import { RegisterBase } from '../register.base';

@Component({
  standalone: false,
  selector: 'app-register-mobile',
  templateUrl: './register-mobile.component.html',
  styleUrl: './register-mobile.component.scss',
})
export class RegisterMobileComponent extends RegisterBase {}
