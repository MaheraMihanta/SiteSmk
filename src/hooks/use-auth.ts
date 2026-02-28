import { useEffect, useMemo, useState } from "react";

import { clearTokens, isAuthenticated, subscribeAuthChanges } from "@/lib/api";

export const useAuth = () => {
  const [authenticated, setAuthenticated] = useState(isAuthenticated());

  useEffect(() => {
    const unsubscribe = subscribeAuthChanges(() => {
      setAuthenticated(isAuthenticated());
    });

    return unsubscribe;
  }, []);

  return useMemo(
    () => ({
      isAuthenticated: authenticated,
      logout: clearTokens,
    }),
    [authenticated],
  );
};

