import { InjectionToken } from '@angular/core';

/**
 * The User-Agent of the current SSR request, provided only by server.ts.
 * Inject with `{ optional: true }`: it is null in the browser.
 */
export const SERVER_USER_AGENT = new InjectionToken<string>('SERVER_USER_AGENT');

/**
 * The server cannot measure the screen, so it guesses from the device:
 * a phone gets the mobile components, everything else the desktop ones.
 * The browser replaces the guess with the real width as soon as the app starts.
 */
export function guessScreenWidth(userAgent: string | null | undefined): number {
  return /Mobi|Android|iPhone|iPod/i.test(userAgent || '') ? 390 : 1200;
}
