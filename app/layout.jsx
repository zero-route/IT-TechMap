import "./globals.css";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";

const sans = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "TechMap — Peta Profesi IT",
  description: "Kenali 45 profesi IT, tugas harian, jenjang karier, dan alat yang dipakai di lapangan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
