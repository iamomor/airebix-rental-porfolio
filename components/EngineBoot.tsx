"use client";

import { useEffect } from "react";

/**
 * Boots the demo/choreography engine via dynamic import so the heavy
 * interactive code is code-split out of the first-load bundle and never
 * blocks first paint. The page itself is static HTML.
 */
export default function EngineBoot() {
  useEffect(() => {
    let cancelled = false;
    import("@/lib/engine").then((m) => {
      if (!cancelled) m.initSite();
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
