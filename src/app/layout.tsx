import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Inter, JetBrains_Mono, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const libre = Libre_Baskerville({ variable: "--font-baskerville", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "The Frozen Coordinates | IIT Jammu × UNI6CTF",
  description: "Explore the forgotten expedition of Sonamarg through The Frozen Coordinates, an IIT Jammu × UNI6CTF cryptographic flag transformation archive.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${jetbrains.variable} ${libre.variable}`}>
      <body>{children}</body>
    </html>
  );
}
