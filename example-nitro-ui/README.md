# nitro-thermal — NitroUI example

A [NitroUI](https://nitro-ui.com) app demonstrating [`nitro-thermal`](../packages/nitro-thermal): polling `getCurrentThermalState()`, the `useThermalState()` hook, and `addThermalStateListener()` with unsubscribing. It's the NitroUI counterpart of the React Native app in [`../example`](../example).

This app uses [Bun](https://bun.sh), not npm, and it isn't one of the repo's npm workspaces. NitroUI 0.7 needs a recent Bun: 1.3.6 can't parse its CLI, 1.5.0 works. Run `bun upgrade` if `bun install` fails with `Unexpected }`.

## Run

The app installs the library as a packed tarball, the way it arrives from npm. A symlinked workspace would make the bundler find a second copy of React in `../packages/nitro-thermal/node_modules`.

```bash
bun run pack:library
bun install
bun run start
```

Press `i` in the dev server to build and open the app on iOS, or `a` for Android. See the [NitroUI CLI](https://www.npmjs.com/package/nitro-ui-cli) for the toolchain each platform needs (Xcode 27 for iOS; JDK 17, Android SDK 36 and NDK 29.0.14206865 for Android).

After changing the library, pack and install it again:

```bash
bun run pack:library && bun install --force
```

> Thermal state is only meaningful on real hardware — simulators and emulators generally report `nominal` regardless of load.
