import { DOCUMENT } from '@angular/common';
import { HostListener, inject, Directive } from '@angular/core';
import { UserProfileService } from 'rp-travel-ui';

@Directive()
export abstract class DropDownBase {
  alertTrigger = false;
  userProfileService = inject(UserProfileService);
  private document = inject(DOCUMENT);

  get userName() {
    return this.userProfileService.user.firstName + ' ' + this.userProfileService.user.lastName;
  }

  get menuXPosition(): 'before' | 'after' {
    return this.document.documentElement.dir === 'rtl' ? 'after' : 'before';
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    const screenWidth = window.innerWidth;
    if (screenWidth < 768) this.alertTrigger = false;
  }
}
