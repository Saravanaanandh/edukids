import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // Varied weights for fun typography
});

export const metadata: Metadata = {
  title: "LKG Math Playground",
  description: "A fun way to learn math!",
};

import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fredoka.variable} antialiased`}>
        <LanguageProvider>
          <LanguageToggle />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
