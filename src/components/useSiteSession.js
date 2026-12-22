"use client";

import { useEffect, useState } from "react";
import { readPortalSession, subscribeToPortalSession } from "../auth/portalAuth";

export function useSiteSession() {
  // The first render runs before browser storage is available.
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    let generation = 0;
    async function refreshSession() {
      const request = ++generation;
      const current = await readPortalSession();
      if (request === generation) setSession(current);
    }

    refreshSession();
    const unsubscribe = subscribeToPortalSession(refreshSession);
    return () => {
      generation++;
      unsubscribe();
    };
  }, []);

  return session;
}
