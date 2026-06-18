import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ErrorBannerComponent } from './components/error-banner/error-banner.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';

@NgModule({
  declarations: [ErrorBannerComponent, LoadingSpinnerComponent],
  imports: [CommonModule],
})
export class SharedModule {}
