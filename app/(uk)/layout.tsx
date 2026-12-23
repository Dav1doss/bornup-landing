import type { Viewport } from "next";
import RootShell from "@/components/RootShell";
import { siteMeta } from "@/lib/meta";

export const metadata = siteMeta("uk");
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3efe9" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="uk">{children}</RootShell>;
}
