import { Component } from '@angular/core';
import { ResetPasswordBase } from './reset-password.base';

@Component({
  standalone: false,
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
})
export class ResetPasswordComponent extends ResetPasswordBase {}
