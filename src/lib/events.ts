export type Event = {
  name: string
  properties?: Record<string, string | number | boolean>
}

// Analytics are intentionally disabled on this site.
export function trackEvent(event: Event) {
  void event
}
