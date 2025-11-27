import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

// 2. Configure Metadata & Favicon
export const metadata: Metadata = {
  title: 'Grace Rock Church | Agege, Lagos',
  description: 'A sanctuary for the modern believer. Raising a generation of believers who are spiritually vibrant and socially relevant.',
  icons: {
    // This sets the browser tab icon to your logo
    icon: '/church-logo.jpg', 
    apple: '/church-logo.jpg', // Optional: for iPhone home screen shortcuts
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
