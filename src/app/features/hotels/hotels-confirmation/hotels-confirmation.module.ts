import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HotelsConfirmationRoutingModule } from './hotels-confirmation-routing.module';
import { HotelsConfirmationComponent } from './hotels-confirmation.component';
import { SharedModule } from '../../../shared/shared.module';
import { MobileHotelsConfirmationComponent } from './mobile-hotels-confirmation/mobile-hotels-confirmation.component';
import { HotelsConfirmationSwitchComponent } from './hotels-confirmation.switch';


@NgModule({
  declarations: [
    HotelsConfirmationComponent, MobileHotelsConfirmationComponent, HotelsConfirmationSwitchComponent
  ],
  imports: [
    CommonModule,
    HotelsConfirmationRoutingModule,
    SharedModule
  ]
})
export class HotelsConfirmationModule { }
