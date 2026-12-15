import { Component } from '@angular/core';
import { GalleryBase } from './gallery.base';

@Component({
  standalone: false,
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
  host: {}
})
export class GalleryComponent extends GalleryBase {}
