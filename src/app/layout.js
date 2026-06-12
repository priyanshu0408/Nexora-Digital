import { Inter, Inter_Tight, Space_Grotesk } from "next/font/google";
import "./globals.css";
import TubesCursor from "../components/ui/tubes-curor";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-headings",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-numbers",
  display: "swap",
});

export const metadata = {
  title: "Fabulous Media | Elite Digital Growth & AI Marketing Intelligence",
  description: "Fabulous Media helps ambitious brands scale and dominate SEO, performance marketing, social media, automation, and AI growth systems across India, UAE, USA, UK, and Canada.",
  keywords: "digital growth, performance marketing, SEO agency, AI marketing, business automation, Fabulous Media",
  authors: [{ name: "Fabulous Media" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <TubesCursor />
        {children}
      </body>
    </html>
  );
}
