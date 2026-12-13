import { Routes } from '@angular/router';
import { AboutUsComponent } from './features/about-us/about-us.component';
import { ContactUsComponent } from './features/contact-us/contact-us.component';
import { PrivacyPolicyComponent } from './features/privacy-policy/privacy-policy.component';
import { TermsAndConditionsComponent } from './features/terms-and-conditions/terms-and-conditions.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'flight-results',
    loadChildren: () =>
      import('./features/flights/flight-results/flight-results.module').then((m) => m.FlightResultsModule),
  },
  {
    path: 'flight-fares',
    loadChildren: () =>
      import('./features/flights/fare-selection/fare-selection.module').then((m) => m.FareSelectionModule),
  },
  {
    path: 'flight-checkout',
    loadChildren: () =>
      import('./features/flights/flight-checkout/flight-checkout.module').then((m) => m.FlightCheckoutModule),
  },
  {
    path: 'paymentresult',
    loadChildren: () =>
      import('./features/flights/flight-confirmation/flight-confirmation.module').then(
        (m) => m.FlightConfirmationModule,
      ),
  },
  {
    path: 'user-management',
    loadChildren: () => import('./features/user-management/user-management.module').then((m) => m.UserManagementModule),
  },
  {
    path: 'about-us',
    component: AboutUsComponent,
  },
  {
    path: 'contact-us',
    component: ContactUsComponent,
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
  },
  {
    path: 'terms',
    component: TermsAndConditionsComponent,
  },
  {
    path: 'terms-and-conditions',
    component: TermsAndConditionsComponent,
  },
  { path: 'hotels-results', loadChildren: () => import('./features/hotels/hotels-results/hotels-results.module').then(m => m.HotelsResultsModule) },
  { path: 'hotels-rooms', loadChildren: () => import('./features/hotels/hotels-rooms/hotels-rooms.module').then(m => m.HotelsRoomsModule) },
  { path: 'hotels-checkout', loadChildren: () => import('./features/hotels/hotels-checkout/hotels-checkout.module').then(m => m.HotelsCheckoutModule) },
  { path: 'paymentresult/hotel', loadChildren: () => import('./features/hotels/hotels-confirmation/hotels-confirmation.module').then(m => m.HotelsConfirmationModule) },
  { path: 'flights', loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule) },
  { path: 'hotels', loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule) },
  {
    path: '**',
    component: NotFoundComponent,
    data: { seo: { title: 'Page not found - Orhas', description: 'This page does not exist.', robots: 'noindex, follow' } },
  },
];
