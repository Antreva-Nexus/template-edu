import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antreva Edu - Gestión de Academia",
  description: "Gestiona tu academia sin complicaciones",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
