import { Component } from '@angular/core';
import { ResetPasswordBase } from '../reset-password.base';

@Component({
  standalone: false,
  selector: 'app-reset-password-mobile',
  templateUrl: './reset-password-mobile.component.html',
  styleUrl: './reset-password-mobile.component.scss',
})
export class ResetPasswordMobileComponent extends ResetPasswordBase {}
