// examples/kiln-docs/app/components/docs-store.ts
import { useSyncExternalStore } from "react";

let active: string | null = null;
const listeners = new Set<() => void>();

export function setActivePath(path: string) {
    if (path === active) return;
    active = path;
    listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

// On the server and during hydration the store is empty, so the page URL is used.
// After that, the value follows the scroll position.
export function useActivePath(fallback: string): string {
    const current = useSyncExternalStore(subscribe, () => active, () => null);
    return current ?? fallback;
}