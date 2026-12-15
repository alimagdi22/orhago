import { Component } from '@angular/core';
import { OtpBase } from '../otp.base';

@Component({
  standalone: false,
  selector: 'app-otp-mobile',
  templateUrl: './otp-mobile.component.html',
  styleUrl: './otp-mobile.component.scss',
})
export class OtpMobileComponent extends OtpBase {}
