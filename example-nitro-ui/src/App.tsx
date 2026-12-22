/**
 * Thermal Monitor example app for NitroUI.
 * Mirrors ../example (React Native) using the same nitro-thermal API.
 */

import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import {
  addThermalStateListener,
  getCurrentThermalState,
  useThermalState,
  type ThermalState,
} from 'nitro-thermal'
import { TapGestureRecognizer, Text, useColorScheme, View } from 'nitro-ui-renderer'

// Every Text here is one short line, which iOS draws fastest with Core Text.
const oneLine = { numberOfLines: 1, iosRenderer: 'core-text' } as const

export function App() {
  const dark = useColorScheme() === 'dark'
  return (
    <View
      style={{ background: dark ? 0x1a1a1aff : 0xf5f5f5ff }}
      layout={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}
    >
      <ThermalDemo />
    </View>
  )
}

function ThermalDemo() {
  const [polledState, setPolledState] = useState<ThermalState | null>(null)
  const [lastCallback, setLastCallback] = useState<string | null>(null)

  const thermalState = useThermalState({
    onNominal: () => setLastCallback('onNominal'),
    onFair: () => setLastCallback('onFair'),
    onSerious: () => setLastCallback('onSerious'),
    onCritical: () => setLastCallback('onCritical'),
    onChange: (current, previous) => {
      console.log(`Thermal: ${previous} → ${current}`)
    },
  })

  return (
    <>
      <Text fontSize={28} fontWeight="bold" color={0x555555ff} {...oneLine}>
        Thermal Monitor
      </Text>
      <Text fontSize={14} color={0x999999ff} layout={{ marginTop: 4, marginBottom: 32 }} {...oneLine}>
        nitro-thermal on NitroUI
      </Text>

      <Card>
        <Label>Current Thermal State (polled):</Label>
        <Value>{polledState ?? 'Press button to check'}</Value>
        <Button title="Get Thermal State" onPress={() => setPolledState(getCurrentThermalState())} />
      </Card>

      <Card>
        <Label>Thermal State (useThermalState):</Label>
        <Value>{thermalState}</Value>
        {lastCallback !== null ? <Label>Last callback: {lastCallback}</Label> : null}
      </Card>

      <ListenerCard />
    </>
  )
}

/** Subscribes with addThermalStateListener directly, so unsubscribing can be tried too. */
function ListenerCard() {
  const [listening, setListening] = useState(false)
  const [events, setEvents] = useState<ThermalState[]>([])

  useEffect(() => {
    if (!listening) return
    const unsubscribe = addThermalStateListener((state) => {
      setEvents((previous) => [...previous, state])
    })
    return unsubscribe
  }, [listening])

  return (
    <Card>
      <Label>addThermalStateListener:</Label>
      <Value>{listening ? `${events.length} event${events.length === 1 ? '' : 's'}` : 'Not listening'}</Value>
      {events.length > 0 ? <Label>Last event: {events[events.length - 1]}</Label> : null}
      <Button
        title={listening ? 'Unsubscribe' : 'Subscribe'}
        onPress={() => {
          if (!listening) setEvents([])
          setListening(!listening)
        }}
      />
    </Card>
  )
}

function Card({ children }: PropsWithChildren) {
  const dark = useColorScheme() === 'dark'
  return (
    <View
      style={{ background: dark ? 0x2a2a2aff : 0xffffffff, cornerRadius: 12 }}
      layout={{ alignSelf: 'stretch', padding: 20, marginBottom: 16 }}
    >
      {children}
    </View>
  )
}

function Label({ children }: { children: string | string[] }) {
  return (
    <Text fontSize={14} color={0x666666ff} layout={{ marginBottom: 8 }} {...oneLine}>
      {children}
    </Text>
  )
}

function Value({ children }: { children: string }) {
  return (
    <Text fontSize={22} fontWeight="semibold" color={0x888888ff} layout={{ marginBottom: 16 }} {...oneLine}>
      {children.toUpperCase()}
    </Text>
  )
}

function Button({ title, onPress }: { title: string; onPress: () => void }) {
  const gestures = useMemo(() => {
    const tap = new TapGestureRecognizer()
    tap.onTap = () => onPress()
    return [tap]
  }, [onPress])
  return (
    <View
      style={{ background: 0x007affff, cornerRadius: 8 }}
      layout={{ alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 16 }}
      gestureRecognizers={gestures}
    >
      <Text fontSize={16} fontWeight="medium" color={0xffffffff} {...oneLine}>
        {title}
      </Text>
    </View>
  )
}
