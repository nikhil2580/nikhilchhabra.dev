import type { Metadata } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", axes: ["opsz"] });

const { name, title, positioning, site } = portfolio.profile;

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: `${name}, ${title}`,
  description: positioning,
  openGraph: { type: "profile", url: site, title: `${name}, ${title}`, description: positioning },
};

// Runs before the first paint, so a returning visitor never sees the wrong theme or reading mode flash by.
const restorePreferences = `try{for(const key of["theme","mode"]){const value=localStorage.getItem(key);if(value)document.documentElement.dataset[key]=value}}catch{}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restorePreferences }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
