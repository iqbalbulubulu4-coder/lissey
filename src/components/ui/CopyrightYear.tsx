"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Copyright ili. Prerender zamanı server `new Date()` oxuya bilmədiyindən
 * server snapshot sabitdir; brauzer tərəfindən real il qaytarılır.
 */
export function CopyrightYear({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );

  return <>{year}</>;
}
