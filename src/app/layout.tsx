import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { ReactQueryProvider } from "@/components/providers/react-query";
import { RealtimeProvider } from "@/components/providers/realtime";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Realtime Secure Chat",
  description: "A secure and self destructing realtime chat app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} antialiased dark`}>
        <ReactQueryProvider>
          <RealtimeProvider>{children}</RealtimeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
