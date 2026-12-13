import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SERVER_RESPONSE } from '../../core/tokens/server-response.token';

// Unknown URLs land here instead of silently redirecting home (QA F56).
// SEO marks it noindex via the route data; during SSR the server response gets a real
// 404 status so crawlers don't index it as a soft 404 (SERVER_RESPONSE comes from server.ts).
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, TranslateModule],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  constructor() {
    inject(SERVER_RESPONSE, { optional: true })?.status(404);
  }
}
