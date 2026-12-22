---
"react-native-nitro-thermal": patch
---

Fix an error on Android when the function returned by `addThermalStateListener` was called more than once. The second call threw `IllegalArgumentException: Listener was not added`, because Android throws if the same listener is removed twice. Now only the first call removes the listener and later calls do nothing, as on iOS.
