internal import Foundation
internal import NitroModules

final class HybridThermalMonitor: HybridThermalMonitorSpec {
  static func getCurrentThermalState() throws -> ThermalState {
    return thermalState(ProcessInfo.processInfo.thermalState)
  }

  static func addThermalStateListener(
    listener: any Callback<ThermalState, Void>
  ) throws -> ListenerSubscription {
    // ProcessInfo can post this on any thread. callAndForget runs the listener on its own JS runtime.
    let observer = NotificationCenter.default.addObserver(
      forName: ProcessInfo.thermalStateDidChangeNotification,
      object: nil,
      queue: nil
    ) { _ in
      listener.callAndForget(thermalState(ProcessInfo.processInfo.thermalState))
    }

    // Report the current state right away, as Android does when a listener is added.
    listener.callAndForget(thermalState(ProcessInfo.processInfo.thermalState))

    // Removing an observer twice is harmless, so remove() is safe to call more than once.
    return ListenerSubscription(remove: .native {
      NotificationCenter.default.removeObserver(observer)
    })
  }

  private static func thermalState(_ state: ProcessInfo.ThermalState) -> ThermalState {
    switch state {
    case .nominal:
      return .nominal
    case .fair:
      return .fair
    case .serious:
      return .serious
    case .critical:
      return .critical
    @unknown default:
      return .unknown
    }
  }
}
