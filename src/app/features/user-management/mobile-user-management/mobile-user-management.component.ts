import { Component } from '@angular/core';
import { UserManagementBase } from '../user-management.base';

@Component({
  standalone: false,
  selector: 'app-mobile-user-management',
  templateUrl: './mobile-user-management.component.html',
  styleUrl: './mobile-user-management.component.scss',
})
export class MobileUserManagementComponent extends UserManagementBase {}
