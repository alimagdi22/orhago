import { Component } from '@angular/core';
import { FooterBase } from './footer.base';

@Component({
  standalone: false,
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent extends FooterBase {}
