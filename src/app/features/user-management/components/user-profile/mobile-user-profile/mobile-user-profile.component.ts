import { Component } from '@angular/core';
import { UserProfileBase } from '../user-profile.base';

@Component({
  standalone: false,
  selector: 'app-mobile-user-profile',
  templateUrl: './mobile-user-profile.component.html',
  styleUrl: './mobile-user-profile.component.scss',
})
export class MobileUserProfileComponent extends UserProfileBase {}
