
import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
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
  title: "ChatGPT Clone",
  description: "A ChatGPT-like chat interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="h-full flex flex-col bg-[#0a0a0a] text-[#ededed]">
        <Navbar />
        {children}

     <script async src="https://stagingbackend.chatfleek.com/api/widget/snippet.js?widgetKey=widget_ea4b9366-5c4d-4cd4-a62d-86c1c7ae4e35"/>


       
      </body>
    </html>
  );
}
