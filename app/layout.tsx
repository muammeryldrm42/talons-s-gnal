import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/app/providers";

export const metadata: Metadata = {
  title: "Talons Signal",
  description: "Farcaster-native signal and quest mini app",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Talons Signal",
    description: "Farcaster-native signal and quest mini app",
    images: ["/preview.png"]
  },
  other: {
    "fc:miniapp": "Talons Signal"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
