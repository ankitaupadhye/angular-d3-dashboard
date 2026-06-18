import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EnvironmentBannerComponent } from './components/environment-banner/environment-banner.component';
import { MachineStatusComponent } from './components/machine-status/machine-status.component';
import { OrderProgressComponent } from './components/order-progress/order-progress.component';
import { InterruptsTableComponent } from './components/interrupts-table/interrupts-table.component';
import { PpmChartComponent } from './components/ppm-chart/ppm-chart.component';
import { PartsProducedChartComponent } from './components/parts-produced-chart/parts-produced-chart.component';

@NgModule({
  declarations: [
    DashboardComponent,
    EnvironmentBannerComponent,
    MachineStatusComponent,
    OrderProgressComponent,
    InterruptsTableComponent,
    PpmChartComponent,
    PartsProducedChartComponent,
  ],
  imports: [CommonModule],
})
export class DashboardModule {}
