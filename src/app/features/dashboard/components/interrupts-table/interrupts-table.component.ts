import { Component, OnInit } from '@angular/core';

import { DashboardFacade } from '../../services/dashboard-facade.service';

import { DeviceEvent } from '../../../../shared/models/device-event.model';

@Component({
  selector: 'app-interrupts-table',

  templateUrl: './interrupts-table.component.html',

  styleUrls: ['./interrupts-table.component.scss'],
})
export class InterruptsTableComponent implements OnInit {
  interruptions: DeviceEvent[] = [];

  constructor(private readonly facade: DashboardFacade) {}

  ngOnInit(): void {
    this.facade.state$.subscribe((state) => {
      this.interruptions = [...state.interruptions]

        .reverse()

        .slice(0, 10);
    });
  }
}
