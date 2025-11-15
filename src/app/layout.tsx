import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";
import AnimatedGradientBackground from "@/components/AnimatedGradientBackground";
import TopBar from "@/components/TopBar";

const orbitron = Orbitron({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "League of Legends Strategy Guide",
  description: "A comprehensive guide to League of Legends strategies and roles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.className} pt-20`}>
        <AnimatedGradientBackground />
        <TopBar />
        {children}
      </body>
    </html>
  );
}