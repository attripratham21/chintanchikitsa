import "./globals.css";
import "./premium.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Bowl from "@/components/Bowl";
import JsonLd from "@/components/JsonLd";
import { SITE, NAME, orgLd } from "@/lib/site";
export const metadata = { metadataBase: new URL(SITE), applicationName: NAME, ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}), title: { default: "Chintan.Chikitsa — Understand the Unseen. Heal the Root.", template: "%s | Chintan.Chikitsa" }, description: "A space to explore the deeper patterns that shape your life — emotional awareness, subconscious inquiry, systemic perspectives, breath and sound." };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body><JsonLd data={orgLd} /><Header /><main>{children}</main><Footer /><Bowl /></body>
    </html>
  );
}
