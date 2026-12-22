import { Android, iOS, type HybridObject } from 'nitro-core'
import type { ListenerSubscription } from './ListenerSubscription'
import type { ThermalState } from './ThermalState'

export * from '#nitro/ThermalMonitor'

/** Reads the device's thermal state and reports changes to it. */
@Android({
  language: 'kotlin',
  implementation: { className: 'HybridThermalMonitor' },
})
@iOS({
  language: 'swift',
  implementation: { className: 'HybridThermalMonitor' },
})
export declare class ThermalMonitor extends HybridObject {
  /** Returns the current thermal state. */
  static getCurrentThermalState(): ThermalState

  /** Calls `listener` with the current state, then again whenever it changes. */
  static addThermalStateListener(listener: (state: ThermalState) => void): ListenerSubscription
}
