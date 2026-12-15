import { Component } from '@angular/core';
import { OtpBase } from './otp.base';

@Component({
  standalone: false,
  selector: 'app-otp',
  templateUrl: './otp.component.html',
  styleUrl: './otp.component.scss',
})
export class OtpComponent extends OtpBase {}
