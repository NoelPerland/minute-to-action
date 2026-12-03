import type { Metadata } from "next";
import { NAME } from "../lib/product";
import "./globals.css";
export const metadata: Metadata = {title: NAME, description: NAME === "Reply Desk" ? "A considered support workspace. Triage, draft, review, resolve." : "Turn meeting notes into decisions and work that moves."};
const themeScript = `(() => {
  let saved;
  try { saved = localStorage.getItem("display-theme"); } catch {}
  document.documentElement.dataset.theme = saved === "light" || saved === "dark"
    ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})();`;

export default function Layout({children}:{children: React.ReactNode}) { return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}} /></head><body>{children}</body></html>; }
