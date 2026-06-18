import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

import { DeviceEvent } from '../../../shared/models/device-event.model';

import { Order } from '../../../shared/models/order.model';

import { DashboardState } from '../models/dashboard-state.model';

/**
 * Dashboard Facade
 *
 * Single source of truth for dashboard state.
 */
@Injectable({
  providedIn: 'root',
})
export class DashboardFacade {
  /**
   * Initial dashboard state.
   */
  private readonly initialState: DashboardState = {
    isLoading: false,

    selectedDevice: null,

    currentEvent: null,

    currentOrder: null,

    ppmHistory: [],

    producedPartsHistory: [],

    interruptions: [],

    errorMessage: null,
  };

  /**
   * Internal state store.
   */
  private readonly stateSubject = new BehaviorSubject<DashboardState>(
    this.initialState,
  );

  /**
   * Public observable state.
   */
  readonly state$ = this.stateSubject.asObservable();

  /**
   * Current state snapshot.
   */
  get snapshot(): DashboardState {
    return this.stateSubject.value;
  }

  /**
   * Current selected device.
   */
  get selectedDevice(): string | null {
    return this.snapshot.selectedDevice;
  }

  /**
   * User selected a new device.
   *
   * Reset dashboard state
   * while keeping selected device.
   */
  selectDevice(deviceId: string): void {
    /**
     * Ignore duplicate selection.
     */
    if (this.snapshot.selectedDevice === deviceId) {
      return;
    }

    this.stateSubject.next({
      ...this.initialState,

      selectedDevice: deviceId,

      isLoading: true,

      errorMessage: null,
    });
  }
  /**
   * Update loading state.
   */
  setLoading(loading: boolean): void {
    this.stateSubject.next({
      ...this.snapshot,

      isLoading: loading,
    });
  }

  /**
   * Update latest SSE event.
   */
  updateEvent(event: DeviceEvent): void {
    const current = this.snapshot;

    /**
     * Save interruption events.
     */
    const interruptions =
      event.status !== 'running'
        ? [...current.interruptions, event].slice(-20)
        : current.interruptions;

    /**
     * Calculate cumulative
     * produced parts history.
     */
    const previousProduced = current.producedPartsHistory.length
      ? current.producedPartsHistory[current.producedPartsHistory.length - 1]
      : 0;

    const producedValue = previousProduced + Math.round(event.partsPerMinute);

    this.stateSubject.next({
      ...current,

      currentEvent: event,

      /**
       * Keep latest 100 events.
       */
      ppmHistory: [...current.ppmHistory, event].slice(-100),

      /**
       * Keep latest 100 values.
       */
      producedPartsHistory: [
        ...current.producedPartsHistory,

        producedValue,
      ].slice(-100),

      interruptions,
    });
  }

  /**
   * Update order information.
   */
  updateOrder(order: Order): void {
    this.stateSubject.next({
      ...this.snapshot,

      currentOrder: order,
    });
  }
  /**
   * Set error message.
   */
  setError(message: string): void {
    this.stateSubject.next({
      ...this.snapshot,

      errorMessage: message,
    });
  }

  /**
   * Clear current error.
   */
  clearError(): void {
    this.stateSubject.next({
      ...this.snapshot,

      errorMessage: null,
    });
  }
  /**
   * Reset dashboard.
   */
  reset(): void {
    this.stateSubject.next(this.initialState);
  }
}
