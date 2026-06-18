import { Component, OnInit } from '@angular/core';

import { ApiService } from '../../../../core/services/api.service';

import { DashboardFacade } from '../../../dashboard/services/dashboard-facade.service';

/**
 * Device Selector
 *
 * Loads devices from API.
 *
 * Allows user to choose
 * active manufacturing device.
 */
@Component({
  selector: 'app-device-selector',

  templateUrl: './device-selector.component.html',

  styleUrls: ['./device-selector.component.scss'],
})
export class DeviceSelectorComponent implements OnInit {
  devices: string[] = [];

  constructor(
    private readonly api: ApiService,

    private readonly facade: DashboardFacade,
  ) {}

  ngOnInit(): void {
    this.api.getDevices().subscribe((devices) => {
      this.devices = devices;
    });
  }

  onDeviceChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    this.facade.selectDevice(value);
  }
}
