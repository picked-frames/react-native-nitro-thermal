/** Owns a registered listener. */
export interface ListenerSubscription {
  /** Removes the listener. Safe to call more than once. */
  remove: () => void
}
