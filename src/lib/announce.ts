type Listener = (message: string) => void;
const listeners = new Set<Listener>();

/** Send a message to the polite live region (screen readers). */
export function announce(message: string) {
  listeners.forEach((fn) => fn(message));
}

export function onAnnounce(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
