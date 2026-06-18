import { ChangeDetectionStrategy, Component } from '@angular/core';

import { AppConfigService } from '../../../../core/config/app-config.service';

@Component({
  selector: 'app-environment-banner',

  templateUrl: './environment-banner.component.html',

  styleUrls: ['./environment-banner.component.scss'],

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnvironmentBannerComponent {
  readonly config$ = this.configService.config$;

  constructor(private readonly configService: AppConfigService) {}
}
