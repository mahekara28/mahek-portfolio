import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./intro.css";
import "./interactions.css";
import "./welcome.css";
import { DesktopShell } from "./components/site-shell";
import { PipVoiceProvider } from "./components/pip-voice";
import { ThemeProvider } from "./theme-provider";

const text = localFont({
  src: "../public/fonts/instrument-sans-latin.woff2", weight: "400 700",
  variable: "--font-text", display: "swap",
});

const display = localFont({ src: "../public/fonts/fraunces-latin.woff2", weight: "100 900", variable: "--font-display", display: "swap" });

const description = "I’m Mahek. I tinker with AI agents, voice AI and devtools, then write the guide I wish I’d found two hours earlier.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahekara.vercel.app"),
  title: {
    default: "Mahek Ara — Developer Relations & AI tools",
    template: "%s | Mahek Ara",
  },
  description,
  openGraph: {
    siteName: "Mahek Ara", type: "website",
    title: "Mahek Ara — Developer Relations & AI tools",
    description,
    images: [{ url: "/images/mahek-ara.jpg", width: 900, height: 900, alt: "Mahek Ara" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${text.variable} ${display.variable}`}>
      <body>
        <ThemeProvider>
          <PipVoiceProvider>
            <DesktopShell>{children}</DesktopShell>
          </PipVoiceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
