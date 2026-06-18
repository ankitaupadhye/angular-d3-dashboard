import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
} from '@angular/common/http';

import { Injectable } from '@angular/core';

import { retry } from 'rxjs/operators';

/**
 * Retry Interceptor
 *
 */
@Injectable()
export class RetryInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(retry(3));
  }
}
