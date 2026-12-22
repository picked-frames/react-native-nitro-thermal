# react-native-nitro-thermal

## 0.1.3

### Patch Changes

- [#12](https://github.com/picked-frames/react-native-nitro-thermal/pull/12) [`de76914`](https://github.com/picked-frames/react-native-nitro-thermal/commit/de769140bb6556cac4ae43744dbd072345590405) Thanks [@picked-frames](https://github.com/picked-frames)! - Fix an error on Android when the function returned by `addThermalStateListener` was called more than once. The second call threw `IllegalArgumentException: Listener was not added`, because Android throws if the same listener is removed twice. Now only the first call removes the listener and later calls do nothing, as on iOS.

## 0.1.2

### Patch Changes

- [#10](https://github.com/picked-frames/react-native-nitro-thermal/pull/10) [`f09fe95`](https://github.com/picked-frames/react-native-nitro-thermal/commit/f09fe957ded1fe1aba43db82d09741d47379aac4) Thanks [@picked-frames](https://github.com/picked-frames)! - Update the Nitro Modules toolchain (`react-native-nitro-modules` + `nitrogen`) to 0.37.2 and regenerate the native bindings. The `react-native-nitro-modules` peer range is now `>=0.37.2 <0.38.0`.

## 0.1.1

### Patch Changes

- [#7](https://github.com/picked-frames/react-native-nitro-thermal/pull/7) [`a7f5525`](https://github.com/picked-frames/react-native-nitro-thermal/commit/a7f552501de28ed978c7606f8615bf915f38af99) Thanks [@picked-frames](https://github.com/picked-frames)! - Update the Nitro Modules toolchain (`react-native-nitro-modules` + `nitrogen`) to 0.36.1 and regenerate the native bindings.

- [#7](https://github.com/picked-frames/react-native-nitro-thermal/pull/7) [`a7f5525`](https://github.com/picked-frames/react-native-nitro-thermal/commit/a7f552501de28ed978c7606f8615bf915f38af99) Thanks [@picked-frames](https://github.com/picked-frames)! - nitro breaking version upgrade, small bug fix for circular import, expo compatibility improvements

## 0.1.0

### Minor Changes

- [#3](https://github.com/picked-frames/react-native-nitro-thermal/pull/3) [`8faf407`](https://github.com/picked-frames/react-native-nitro-thermal/commit/8faf407ab7d41f4bf94b47244c29cec572e55003) Thanks [@picked-frames](https://github.com/picked-frames)! - first stable minor release

## 0.0.3

### Patch Changes

- [#1](https://github.com/picked-frames/react-native-nitro-thermal/pull/1) [`aaecd07`](https://github.com/picked-frames/react-native-nitro-thermal/commit/aaecd07229ea259945a8578bb9de25bdecc5bd15) Thanks [@picked-frames](https://github.com/picked-frames)! - update keywords and test release pipeline
