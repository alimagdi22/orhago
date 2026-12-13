import { InjectionToken } from '@angular/core';

/**
 * The Express response for the current SSR request, provided only by server.ts.
 * Typed minimally so no Express types leak into the browser bundle.
 * Inject with `{ optional: true }`: it is null in the browser.
 */
export interface ServerResponseLike {
  status(code: number): unknown;
}

export const SERVER_RESPONSE = new InjectionToken<ServerResponseLike>('SERVER_RESPONSE');
