package com.margelo.nitro.thermal

import android.content.Context
import android.os.Build
import android.os.PowerManager
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import java.util.concurrent.atomic.AtomicBoolean

class HybridThermalMonitor : HybridThermalMonitorSpec() {
  companion object : HybridThermalMonitorSpec.Companion {
    @Volatile private var powerManager: PowerManager? = null

    internal fun initialize(context: Context) {
      if (powerManager != null) return
      powerManager = context.applicationContext.getSystemService(PowerManager::class.java)
    }

    private fun requirePowerManager(): PowerManager =
      powerManager
        ?: throw IllegalStateException(
          "nitro-thermal is not initialized. NitroActivity does this before JavaScript starts; " +
            "if you host JavaScript elsewhere, call ThermalModule.initialize(context) first."
        )

    override fun getCurrentThermalState(): ThermalState {
      val manager = requirePowerManager()
      // PowerManager reports thermal status from Android 10 (API 29). NitroUI supports API 26.
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return ThermalState.UNKNOWN
      return thermalState(manager.currentThermalStatus)
    }

    override fun addThermalStateListener(
      listener: Callback<(state: ThermalState) -> Unit>
    ): ListenerSubscription {
      val manager = requirePowerManager()
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
        listener.callAndForget(ThermalState.UNKNOWN)
        return ListenerSubscription(Callback.native<() -> Unit> {})
      }

      // Android calls a new listener with the current status straight away, on the main thread.
      // callAndForget runs the JS listener on its own runtime.
      val statusListener = PowerManager.OnThermalStatusChangedListener { status ->
        listener.callAndForget(thermalState(status))
      }
      manager.addThermalStatusListener(statusListener)

      // PowerManager throws when a listener is removed twice, so remove() only removes it once.
      val removed = AtomicBoolean(false)
      val remove: Callback<() -> Unit> = Callback.native {
        if (removed.compareAndSet(false, true)) {
          manager.removeThermalStatusListener(statusListener)
        }
      }
      return ListenerSubscription(remove)
    }

    private fun thermalState(status: Int): ThermalState =
      when (status) {
        PowerManager.THERMAL_STATUS_NONE -> ThermalState.NOMINAL
        PowerManager.THERMAL_STATUS_LIGHT -> ThermalState.FAIR
        PowerManager.THERMAL_STATUS_MODERATE -> ThermalState.FAIR
        PowerManager.THERMAL_STATUS_SEVERE -> ThermalState.SERIOUS
        PowerManager.THERMAL_STATUS_CRITICAL -> ThermalState.CRITICAL
        PowerManager.THERMAL_STATUS_EMERGENCY -> ThermalState.CRITICAL
        PowerManager.THERMAL_STATUS_SHUTDOWN -> ThermalState.CRITICAL
        else -> ThermalState.UNKNOWN
      }
  }
}
