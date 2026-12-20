import { useSyncExternalStore } from "react";

const subscribe = (onChange) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/**
 * Keeps the current step in the URL hash, so the browser's back button moves
 * between steps instead of leaving the form. Returns [index, goTo].
 */
export function useHashStep(ids, lastAllowed) {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => ""
  );
  const index = Math.min(Math.max(ids.indexOf(hash), 0), lastAllowed);
  const goTo = (next) => {
    window.location.hash = ids[next];
  };
  return [index, goTo];
}
