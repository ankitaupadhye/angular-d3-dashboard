import { NgModule } from '@angular/core';

import { APP_INITIALIZER } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  HttpClientModule,
  HTTP_INTERCEPTORS,
} from '@angular/common/http';

import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';

import { AppConfigService } from './core/config/app-config.service';

import { RetryInterceptor } from './core/interceptors/retry.interceptor';

import { ApiErrorInterceptor } from './core/interceptors/api-error.interceptor';

import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';

import { EnvironmentBannerComponent } from './features/dashboard/components/environment-banner/environment-banner.component';

import { MachineStatusComponent } from './features/dashboard/components/machine-status/machine-status.component';

import { OrderProgressComponent } from './features/dashboard/components/order-progress/order-progress.component';

import { InterruptsTableComponent } from './features/dashboard/components/interrupts-table/interrupts-table.component';

import { PpmChartComponent } from './features/dashboard/components/ppm-chart/ppm-chart.component';

import { PartsProducedChartComponent } from './features/dashboard/components/parts-produced-chart/parts-produced-chart.component';

import { DeviceSelectorComponent } from './features/devices/components/device-selector/device-selector.component';

import { LoadingSpinnerComponent } from './shared/components/loading-spinner/loading-spinner.component';

import { ErrorBannerComponent } from './shared/components/error-banner/error-banner.component';

export function initializeConfig(
  configService: AppConfigService,
) {
  return () =>
    configService.load();
}

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    EnvironmentBannerComponent,
    LoadingSpinnerComponent,
    MachineStatusComponent,
    DeviceSelectorComponent,
    OrderProgressComponent,
    InterruptsTableComponent,
    PpmChartComponent,
    PartsProducedChartComponent,
    ErrorBannerComponent,
  ],

  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    AppRoutingModule,
  ],

  providers: [
    {
      provide:
        APP_INITIALIZER,

      useFactory:
        initializeConfig,

      deps: [
        AppConfigService,
      ],

      multi: true,
    },

    {
      provide:
        HTTP_INTERCEPTORS,

      useClass:
        RetryInterceptor,

      multi: true,
    },

    {
      provide:
        HTTP_INTERCEPTORS,

      useClass:
        ApiErrorInterceptor,

      multi: true,
    },
  ],

  bootstrap: [
    AppComponent,
  ],
})
export class AppModule {}