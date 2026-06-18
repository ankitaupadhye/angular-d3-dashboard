import { Component, OnDestroy, OnInit } from '@angular/core';

import { Subscription } from 'rxjs';

import { DashboardFacade } from '../../services/dashboard-facade.service';

import { SseService } from '../../../../core/services/sse.service';

import { ApiService } from '../../../../core/services/api.service';

import { AppConfigService } from '../../../../core/config/app-config.service';

import { DeviceEvent } from '../../../../shared/models/device-event.model';

import { Order } from '../../../../shared/models/order.model';

import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-dashboard',

  templateUrl: './dashboard.component.html',

  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, OnDestroy {
  readonly state$ = this.facade.state$;

  constructor(
    public readonly facade: DashboardFacade,

    private readonly sse: SseService,

    private readonly api: ApiService,

    private readonly configService: AppConfigService,
  ) {}

  private eventSubscription?: Subscription;

  private stateSubscription?: Subscription;

  private connectedDevice?: string;

  ngOnInit(): void {
    this.stateSubscription = this.facade.state$.subscribe((state) => {
      const deviceId = state.selectedDevice;

      if (!deviceId) {
        return;
      }

      if (this.connectedDevice === deviceId) {
        return;
      }

      this.connectedDevice = deviceId;

      this.connectToDevice(deviceId);
    });
  }

  private connectToDevice(deviceId: string): void {
    this.eventSubscription?.unsubscribe();

    this.facade.setLoading(true);

    const template =
      this.configService.current?.endpoints?.events || '/events/{deviceId}';

    const endpoint = template.replace('{deviceId}', deviceId);

    const url = `${environment.apiBase}${endpoint}`;

    this.eventSubscription = this.sse.connect<DeviceEvent>(url).subscribe({
      next: (event) => {
        this.facade.updateEvent(event);

        this.facade.setLoading(false);

        if (event.order) {
          this.loadOrder(event.order);
        }
      },

      error: (error) => {
        this.facade.setLoading(false);

        this.facade.setError('Lost connection to real-time device stream.');

        console.error('SSE ERROR:', error);

        setTimeout(() => {
          if (this.connectedDevice) {
            this.connectToDevice(this.connectedDevice);
          }
        }, 5000);
      },
    });
  }

  private loadOrder(orderId: string): void {
    this.api.getOrder(orderId).subscribe({
      next: (order: Order) => {
        this.facade.clearError();

        this.facade.updateOrder(order);
      },

      error: (error) => {
        this.facade.setError('Unable to load order information.');

        console.error('ORDER ERROR:', error);
      },
    });
  }

  ngOnDestroy(): void {
    this.eventSubscription?.unsubscribe();

    this.stateSubscription?.unsubscribe();
  }
}
