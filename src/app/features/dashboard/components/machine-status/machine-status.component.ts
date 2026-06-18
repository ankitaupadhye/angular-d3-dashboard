import { ChangeDetectionStrategy, Component } from '@angular/core';

import { DashboardFacade } from '../../services/dashboard-facade.service';

@Component({
  selector: 'app-machine-status',

  templateUrl: './machine-status.component.html',

  styleUrls: ['./machine-status.component.scss'],

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MachineStatusComponent {
  readonly state$ = this.facade.state$;

  constructor(private readonly facade: DashboardFacade) {}
}
