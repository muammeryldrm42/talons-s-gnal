"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoUser } from "@/lib/mock-data";
import { User } from "@/lib/types";

type AppUserState = {
  user: User;
  loading: boolean;
  isMiniApp: boolean;
};

const AppUserContext = createContext<AppUserState>({
  user: demoUser,
  loading: true,
  isMiniApp: false
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppUserState>({
    user: demoUser,
    loading: true,
    isMiniApp: false
  });

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const mod = await import("@farcaster/miniapp-sdk");
        const sdk = mod.sdk;
        const context = await sdk.context;
        const contextUser = context?.user;

        if (!cancelled && contextUser?.fid) {
          setState({
            user: {
              fid: contextUser.fid,
              username: contextUser.username ?? `fid${contextUser.fid}`,
              displayName: contextUser.displayName ?? contextUser.username ?? `FID ${contextUser.fid}`,
              pfpUrl: contextUser.pfpUrl ?? demoUser.pfpUrl,
              bio: demoUser.bio,
              tsPoints: demoUser.tsPoints,
              referrals: demoUser.referrals,
              streak: demoUser.streak
            },
            loading: false,
            isMiniApp: true
          });
        } else if (!cancelled) {
          setState({ user: demoUser, loading: false, isMiniApp: false });
        }

        if (sdk.actions?.ready) {
          sdk.actions.ready();
        }
      } catch {
        if (!cancelled) {
          setState({ user: demoUser, loading: false, isMiniApp: false });
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => state, [state]);

  return <AppUserContext.Provider value={value}>{children}</AppUserContext.Provider>;
}

export function useAppUser() {
  return useContext(AppUserContext);
}
