"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { withHelpers, type Site, type SiteData } from "@/lib/site";

const Shared = createContext<Site | null>(null);
/** Makes the courses, contact details and menus available to every component. */
export function SiteProvider({
  data,
  children,
}: {
  data: SiteData;
  children: ReactNode;
}) {
  const site = useMemo(() => withHelpers(data), [data]);
  return <Shared value={site}>{children}</Shared>;
}
export function useSite() {
  const site = useContext(Shared);
  if (!site) throw new Error("useSite needs a SiteProvider");
  return site;
}
