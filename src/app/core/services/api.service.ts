import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { AppConfigService } from '../config/app-config.service';

import { Order } from '../../shared/models/order.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(
    private readonly http: HttpClient,

    private readonly config: AppConfigService,
  ) {}

  /**
   * GET /devices
   */
  getDevices(): Observable<string[]> {
    const endpoint = this.config.current?.endpoints?.devices || '/devices';

    return this.http.get<string[]>(`${environment.apiBase}${endpoint}`);
  }

  /**
   * GET /order/{orderId}
   */
  getOrder(orderId: string): Observable<Order> {
    const template =
      this.config.current?.endpoints?.order || '/order/{orderId}';

    const endpoint = template.replace('{orderId}', orderId);

    return this.http.get<Order>(`${environment.apiBase}${endpoint}`);
  }
}
