import { Injectable } from '@angular/core';

import { BehaviorSubject, interval } from 'rxjs';

import { switchMap } from 'rxjs/operators';

import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';

import { AppConfig } from './app-config.model';

@Injectable({
  providedIn: 'root',
})
export class AppConfigService {
  private refreshStarted = false;

  private readonly configSubject = new BehaviorSubject<AppConfig | null>(null);

  readonly config$ = this.configSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  /**
   * Initial config load.
   */
  load(): Promise<void> {
    return this.http

      .get<AppConfig>(`${environment.apiBase}/config`)

      .toPromise()

      .then((config) => {
        this.configSubject.next(config!);

        if (!this.refreshStarted) {
          this.refreshStarted = true;

          this.startRefresh();
        }
      });
  }

  /**
   * Runtime refresh.
   *
   * 
   * Config must update automatically.
   */
  private startRefresh(): void {
    interval(30000)
      .pipe(
        switchMap(() =>
          this.http.get<AppConfig>(`${environment.apiBase}/config`),
        ),
      )

      .subscribe((config) => {
        this.configSubject.next(config);
      });
  }

  get current(): AppConfig | null {
    return this.configSubject.value;
  }
}
