import { Component } from '@angular/core';
import { UserProfileBase } from './user-profile.base';

@Component({
  standalone: false,
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss',
})
export class UserProfileComponent extends UserProfileBase {}
