import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { StudioShell } from "@/components/shell/StudioShell";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});
const mono = JetBrains_Mono({ variable: "--font-jet", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "CU Studio",
  description: "Concept: the CMS behind www.culko.in, phase 2.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${mono.variable} h-full`}>
      <body className="h-full overflow-hidden font-sans">
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
