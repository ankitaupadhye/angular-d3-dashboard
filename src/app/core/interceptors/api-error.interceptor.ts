import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';

import { Injectable } from '@angular/core';

import { Observable, throwError } from 'rxjs';

import { catchError } from 'rxjs/operators';

import { DashboardFacade } from '../../features/dashboard/services/dashboard-facade.service';

/**
 * Global API Error Handler
 *
 * Centralized handling for:
 * - Network errors
 * - Client errors (4xx)
 * - Server errors (5xx)
 * - User notifications
 */
@Injectable()
export class ApiErrorInterceptor implements HttpInterceptor {
  constructor(private readonly facade: DashboardFacade) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let message = 'Unexpected error occurred.';

        /**
         * Network error.
         */
        if (error.status === 0) {
          message = 'Unable to connect to server.';
        } else if (error.status === 400) {

        /**
         * Bad request.
         */
          message = 'Invalid request.';
        } else if (error.status === 401) {

        /**
         * Unauthorized.
         */
          message = 'Unauthorized request.';
        } else if (error.status === 403) {

        /**
         * Forbidden.
         */
          message = 'Access denied.';
        } else if (error.status === 404) {

        /**
         * Not found.
         */
          message = 'Requested resource not found.';
        } else if (error.status >= 500) {

        /**
         * Server error.
         */
          message = 'Server unavailable. Please try again later.';
        }

        /**
         * Avoid repeatedly
         * showing the same
         * error message.
         */
        if (this.facade.snapshot.errorMessage !== message) {
          this.facade.setError(message);
        }

        /**
         * Keep console logging
         * for debugging.
         */
        console.error('API ERROR:', error);

        return throwError(() => error);
      }),
    );
  }
}
