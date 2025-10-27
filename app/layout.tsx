import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghoustly 3D - Stylized Realism 3D Artist",
  description: "Professional 3D artist specializing in stylized realism for Roblox projects. Characters, creatures, weapons with clean topology, hand-painted or PBR textures, and game-ready rigs.",
  keywords: ["3D artist", "Roblox", "3D modeling", "stylized realism", "game assets", "character modeling", "weapon modeling"],
  authors: [{ name: "Ghoustly 3D" }],
  openGraph: {
    title: "Ghoustly 3D - Stylized Realism 3D Artist",
    description: "Professional 3D artist specializing in stylized realism for Roblox projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
