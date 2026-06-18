/**
 * Order Information
 *
 * Returned from:
 * GET /order/{orderId}
 */
export interface Order {
  /**
   * Event timestamp.
   */
  timestamp: number;

  /**
   * Current production speed.
   */
  partsPerMinute: number;

  /**
   * Machine status.
   */
  status: 'running' | 'stopped' | 'maintenance';

  /**
   * Device identifier.
   */
  deviceId: string;

  /**
   * Order identifier.
   */
  order: string;

  /**
   * Production target quantity.
   */
  productionTarget?: number;

  /**
   * Current produced quantity.
   */
  productionState?: number;
}
