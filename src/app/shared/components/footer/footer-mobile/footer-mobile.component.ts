import { Component } from '@angular/core';
import { FooterBase } from '../footer.base';

@Component({
  standalone: false,
  selector: 'app-footer-mobile',
  templateUrl: './footer-mobile.component.html',
  styleUrl: './footer-mobile.component.scss',
})
export class FooterMobileComponent extends FooterBase {}
