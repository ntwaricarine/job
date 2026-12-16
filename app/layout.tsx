import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Igihe — Plan your day",
  description: "A simple daily planner, clock and focus timer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="rw"><body>{children}</body></html>;
}
