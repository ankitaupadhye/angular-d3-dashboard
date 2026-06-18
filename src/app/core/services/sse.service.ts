import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * SSE Service
 *
 * Wraps browser EventSource API
 * into RxJS Observable.
 *
 * This allows Angular components
 * to subscribe/unsubscribe cleanly.
 */
@Injectable({
  providedIn: 'root',
})
export class SseService {
  connect<T>(url: string): Observable<T> {
    return new Observable<T>((observer) => {
      const eventSource = new EventSource(url);

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          observer.next(data);
        } catch (error) {
          observer.error(error);
        }
      };

      eventSource.onerror = (error) => {
        observer.error(error);

        eventSource.close();
      };

      /**
       * Cleanup
       */
      return () => {
        eventSource.close();
      };
    });
  }
}
