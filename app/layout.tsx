import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "B2 English Academy",
  description: "Aprende inglés nivel B2 Cambridge FCE con ejercicios interactivos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-slate-800 text-slate-400 text-center py-4 text-sm mt-auto">
          © 2026 B2 English Academy · Cambridge FCE Preparation
        </footer>
      </body>
    </html>
  );
}
