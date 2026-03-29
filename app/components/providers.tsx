"use client";

import { SessionProvider } from "next-auth/react";
import { SWRConfig } from "swr";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig value={{ fetcher: (url: string) => fetch(url).then((r) => r.ok ? r.json() : null) }}>
      <SessionProvider>{children}</SessionProvider>
    </SWRConfig>
  );
}
