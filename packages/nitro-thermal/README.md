# nitro-thermal

[![npm version](https://img.shields.io/npm/v/nitro-thermal)](https://www.npmjs.com/package/nitro-thermal)
[![npm downloads](https://img.shields.io/npm/dm/nitro-thermal)](https://www.npmjs.com/package/nitro-thermal)
[![license](https://img.shields.io/npm/l/nitro-thermal)](https://www.npmjs.com/package/nitro-thermal)

Monitor the thermal state of iOS and Android devices in real time, in [NitroUI](https://nitro-ui.com) apps. Built with [Nitro](https://github.com/margelo/nitro) v1.

This is the NitroUI build of [`react-native-nitro-thermal`](https://www.npmjs.com/package/react-native-nitro-thermal), with the same API. To move a screen from React Native to NitroUI, change the import from `react-native-nitro-thermal` to `nitro-thermal`.

## Installation

```bash
bun add nitro-thermal
```

Then rebuild the app (`bun run ios` or `bun run android`). `nitro-ui prepare` finds the module, generates its bindings with your app's Nitrogen, and links it into both native projects. There's nothing to add to `Info.plist`, `AndroidManifest.xml` or your app delegate.

`nitro-core` comes with NitroUI, so you don't install it yourself. `nitro-thermal` uses whichever Nitro v1 build your NitroUI version pins.

## Platform Requirements

| Platform | Minimum Version | API |
|----------|----------------|-----|
| iOS | 16 (NitroUI's minimum) | `ProcessInfo.thermalState` |
| Android | 10 (API 29) | `PowerManager.currentThermalStatus` |

NitroUI runs on Android 8 (API 26) and up. Android only reports thermal status from Android 10, so on Android 8 and 9 every call returns `unknown`.

## API

### `useThermalState(options?)`

React hook that returns the current thermal state and fires optional callbacks on state changes.

```tsx
import { useThermalState } from 'nitro-thermal'
import { Text } from 'nitro-ui-renderer'

function MyComponent() {
  const thermalState = useThermalState()

  return <Text>Thermal: {thermalState}</Text>
}
```

```tsx
import { useThermalState } from 'nitro-thermal'

function MyComponent() {
  const thermalState = useThermalState({
    onSerious: (previous) => pauseHeavyOperation(),
    onCritical: (previous) => stopHeavyOperation(),
    onNominal: (previous) => resumeHeavyOperation(),
    onChange: (current, previous) => {
      analytics.log('thermal_change', { from: previous, to: current })
    },
  })

  // ...
}
```

| Option | Type | Description |
|--------|------|-------------|
| `onNominal` | `(previous: ThermalState) => void` | Fired when state changes to `nominal` |
| `onFair` | `(previous: ThermalState) => void` | Fired when state changes to `fair` |
| `onSerious` | `(previous: ThermalState) => void` | Fired when state changes to `serious` |
| `onCritical` | `(previous: ThermalState) => void` | Fired when state changes to `critical` |
| `onUnknown` | `(previous: ThermalState) => void` | Fired when state changes to `unknown` |
| `onChange` | `(current: ThermalState, previous: ThermalState) => void` | Fired on any state change |

All options are optional.

### `getCurrentThermalState()`

Returns the current thermal state synchronously.

```typescript
import { getCurrentThermalState, ThermalState } from 'nitro-thermal'

const state = getCurrentThermalState()

if (state === ThermalState.CRITICAL) {
  // eg. displayMessageToUser('Your device is currently overheating, consider closing some of your other apps to increase performance')
}
```

### `addThermalStateListener(listener)`

Listens for thermal state changes. The listener is called with the current state first, then on every change. Returns an unsubscribe function, which is safe to call more than once.

```typescript
import { addThermalStateListener } from 'nitro-thermal'

const unsubscribe = addThermalStateListener((state) => {
  console.log('Thermal state changed:', state)
})

// Clean up listener
unsubscribe()
```

## Types

### `ThermalState`

```typescript
// Use as a type
type ThermalState = 'nominal' | 'fair' | 'serious' | 'critical' | 'unknown'

// Use as runtime values
ThermalState.NOMINAL   // 'nominal'
ThermalState.FAIR      // 'fair'
ThermalState.SERIOUS   // 'serious'
ThermalState.CRITICAL  // 'critical'
ThermalState.UNKNOWN   // 'unknown'
```

| State | Description |
|-------|-------------|
| `nominal` | No thermal issues; running normally |
| `fair` | Slightly elevated; performance may begin throttling |
| `serious` | High temperature; system is actively throttling |
| `critical` | Very high temperature; system may shut down |
| `unknown` | Thermal state could not be determined |

### Platform State Mapping

**iOS** (`ProcessInfo.ThermalState`)

| iOS | Mapped To |
|-----|-----------|
| `.nominal` | `nominal` |
| `.fair` | `fair` |
| `.serious` | `serious` |
| `.critical` | `critical` |

**Android** (`PowerManager.ThermalStatus`)

| Android | Mapped To |
|---------|-----------|
| `THERMAL_STATUS_NONE` | `nominal` |
| `THERMAL_STATUS_LIGHT` | `fair` |
| `THERMAL_STATUS_MODERATE` | `fair` |
| `THERMAL_STATUS_SEVERE` | `serious` |
| `THERMAL_STATUS_CRITICAL` | `critical` |
| `THERMAL_STATUS_EMERGENCY` | `critical` |
| `THERMAL_STATUS_SHUTDOWN` | `critical` |

## Starting JavaScript outside `NitroActivity` (Android)

`nitro-thermal` gets the Android application context from a NitroUI activity initializer, which runs before JavaScript starts. If you host Hermes outside `NitroActivity`, call this first:

```kotlin
com.margelo.nitro.thermal.ThermalModule.initialize(applicationContext)
```

## Notes

- **Temperature values** are not exposed by iOS or Android public APIs — only discrete states are available.
- **Emulators/simulators** real thermal info doesn't exist on emulators / simulators, often returning 'nominal' regardless. Test on real devices

## License

MIT
