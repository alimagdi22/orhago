import { inject, Directive } from '@angular/core';
import { SharedService } from '../../shared.service';

@Directive()
export abstract class FooterBase {
  sharedService = inject(SharedService);

  onNavigate() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
