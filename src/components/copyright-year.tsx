"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Current year, read on the client only. Reading the clock while prerendering
 * is not allowed under cacheComponents, so the server renders nothing here.
 */
export function CopyrightYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? ""}</>;
}
