import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HotelsConfirmationComponent } from './hotels-confirmation.component';
import { MobileHotelsConfirmationComponent } from './mobile-hotels-confirmation/mobile-hotels-confirmation.component';
import { HotelsConfirmationSwitchComponent } from './hotels-confirmation.switch';

const routes: Routes = [{ path: '', component: HotelsConfirmationSwitchComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HotelsConfirmationRoutingModule { }
