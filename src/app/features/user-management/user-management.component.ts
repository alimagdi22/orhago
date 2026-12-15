import { Component } from '@angular/core';
import { UserManagementBase } from './user-management.base';

@Component({
  standalone: false,
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.scss',
})
export class UserManagementComponent extends UserManagementBase {}
