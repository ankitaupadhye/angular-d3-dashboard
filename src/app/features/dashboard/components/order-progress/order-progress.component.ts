import { Component, OnInit } from '@angular/core';

import { DashboardFacade } from '../../services/dashboard-facade.service';

@Component({
  selector: 'app-order-progress',

  templateUrl: './order-progress.component.html',

  styleUrls: ['./order-progress.component.scss'],
})
export class OrderProgressComponent implements OnInit {
  target = 0;

  produced = 0;

  progress = 0;

  constructor(private readonly facade: DashboardFacade) {}

  ngOnInit(): void {
    this.facade.state$.subscribe((state) => {
      const order = state.currentOrder;

      if (!order) {
        return;
      }

      this.target = order.productionTarget || 0;

      this.produced = order.productionState || 0;

      this.progress = this.calculateProgress();
    });
  }

  private calculateProgress(): number {
    if (!this.target) {
      return 0;
    }

    return Math.round((this.produced / this.target) * 100);
  }
}
