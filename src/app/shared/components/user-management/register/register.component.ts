import { Component } from '@angular/core';
import { RegisterBase } from './register.base';

@Component({
  standalone: false,
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent extends RegisterBase {}
