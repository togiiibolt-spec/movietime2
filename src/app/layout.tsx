import type { Metadata } from "next";
import "./globals.css";
import DevToolsKill from "@/components/DevToolsKill";

export const metadata: Metadata = {
  title: "Movie Time",
  description: "Watch movies and series",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <DevToolsKill />
        {children}
      </body>
    </html>
  );
}
