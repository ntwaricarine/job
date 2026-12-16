import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IGIHE | Amakuru ku Rwanda no ku Isi",
  description: "Urubuga rw'amakuru, inkuru n'isesengura ku Rwanda no ku Isi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="rw"><body>{children}</body></html>;
}
