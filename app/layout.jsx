import "./globals.css";
import "./premium.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Bowl from "@/components/Bowl";
export const metadata = { title: "Chintan.Chikitsa — Understand the Unseen. Heal the Root.", description: "Systemic, somatic and reflective inquiry — a space to explore the deeper patterns that shape your life." };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body><Header /><main>{children}</main><Footer /><Bowl /></body>
    </html>
  );
}
