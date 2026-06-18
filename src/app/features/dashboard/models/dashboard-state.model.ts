import { DeviceEvent } from '../../../shared/models/device-event.model';

import { Order } from '../../../shared/models/order.model';

/**
 * Dashboard State
 *
 * Central state used by DashboardFacade.
 */
export interface DashboardState {
  /**
   * Global loading flag.
   */
  isLoading: boolean;

  /**
   * Currently selected device.
   */
  selectedDevice: string | null;

  /**
   * Latest event received from SSE.
   */
  currentEvent: DeviceEvent | null;

  /**
   * Current order details.
   */
  currentOrder: Order | null;

  /**
   * Historical Parts Per Minute values.
   *
   * Used by D3 PPM chart.
   */
  ppmHistory: DeviceEvent[];

  /**
   * Historical produced parts values.
   *
   * Used by Produced Parts chart.
   */
  producedPartsHistory: number[];

  /**
   * Latest production interruptions.
   *
   * Contains stopped and maintenance events.
   */
  interruptions: DeviceEvent[];
  /**
   * Latest application error.
   */
  errorMessage: string | null;
}
