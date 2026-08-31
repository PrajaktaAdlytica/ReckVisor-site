import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Poppins, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  variable: "--font-entrance",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-entrance-serif",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rackvisor.com"),
  title: "Rackvisor | AI Infrastructure Data Center Ops",
  description:
    "Rackvisor unifies inventory, incidents, capacity, racks, power, cooling, and customers for GPU cloud, AI lab, colocation, and enterprise infrastructure teams.",
  icons: {
    icon: "/favicon-reckvisor-v2.svg",
    shortcut: "/favicon-reckvisor-v2.svg",
  },
  openGraph: {
    title: "Rackvisor | AI Infrastructure Data Center Ops",
    description:
      "Inventory, incidents, and capacity for high-density GPU data centers.",
    siteName: "Rackvisor",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rackvisor | AI Infrastructure Data Center Ops",
    description: "Inventory, incidents, and capacity for high-density GPU data centers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.variable} ${ibmPlexMono.variable} ${poppins.variable} ${sourceSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
