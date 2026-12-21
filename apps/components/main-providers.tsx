"use client";

import { createContext, type ReactNode, useContext } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";

const InsideChrome = createContext(false);

/** Header, footer and the toaster the site runs on. Safe to nest. */
export function MainProviders({ children }: { children: ReactNode }) {
  const alreadyWrapped = useContext(InsideChrome);

  if (alreadyWrapped) return <>{children}</>;

  return (
    <InsideChrome.Provider value={true}>
      <SiteHeader />
      {children}
      <SiteFooter />
      <Toaster position="bottom-right" />
    </InsideChrome.Provider>
  );
}
