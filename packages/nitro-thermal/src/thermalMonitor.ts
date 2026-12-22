import { ThermalMonitor } from './specs/ThermalMonitor.nitro'
import type { ThermalState as ThermalStateType } from './specs/ThermalState'

/** Returns the current thermal state of the device synchronously. */
export function getCurrentThermalState(): ThermalStateType {
  return ThermalMonitor.getCurrentThermalState()
}

/**
 * Registers a listener that fires with the current state, then whenever the thermal state changes.
 * Returns a function that unregisters the listener when called.
 */
export function addThermalStateListener(listener: (state: ThermalStateType) => void): () => void {
  const subscription = ThermalMonitor.addThermalStateListener(listener)
  return () => subscription.remove()
}

export const ThermalState = {
  NOMINAL: 'nominal',
  FAIR: 'fair',
  SERIOUS: 'serious',
  CRITICAL: 'critical',
  UNKNOWN: 'unknown',
} as const satisfies Record<string, ThermalStateType>

export type ThermalState = ThermalStateType
