import { Component } from '@angular/core';
import { GalleryBase } from '../gallery.base';

@Component({
  standalone: false,
  selector: 'app-mobile-gallery',
  templateUrl: './mobile-gallery.component.html',
  styleUrl: './mobile-gallery.component.scss',
  host: {}
})
export class MobileGalleryComponent extends GalleryBase {}
