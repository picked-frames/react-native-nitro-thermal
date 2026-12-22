package com.margelo.nitro.thermal

import android.content.Context
import com.margelo.nitroui.runtime.NitroActivity
import com.margelo.nitroui.runtime.NitroActivityInitializer

/** Gives nitro-thermal the application context before JavaScript starts. */
object ThermalModule : NitroActivityInitializer {
  override fun onCreate(activity: NitroActivity) {
    initialize(activity)
  }

  /** Initializes nitro-thermal for hosts that start JavaScript outside NitroActivity. */
  fun initialize(context: Context) {
    HybridThermalMonitor.initialize(context)
  }
}
