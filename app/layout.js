import { Instrument_Serif, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { themeScript } from "@/components/themeScript";
import MotionProvider from "@/components/MotionProvider";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", adjustFontFallback: false });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", adjustFontFallback: false });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Full-stack engineer in Milan building B2B SaaS and production AI features with TypeScript, React, Next.js, Node.js and AWS.";

export const metadata = {
  metadataBase: new URL("https://murat-dev.vercel.app"),
  title: "Murat Koyun · Full-Stack Software Engineer",
  description,
  openGraph: {
    title: "Murat Koyun · Full-Stack Software Engineer",
    description,
    url: "https://murat-dev.vercel.app",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-paper font-sans text-ink antialiased"><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
