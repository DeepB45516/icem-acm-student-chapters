import "./globals.css";
import SiteShell from "@/components/SiteShell";
import Footer from "@/components/Footer";
import { basePath } from "@/components/siteAssets";

const icon = `${basePath}/shortLogo.png`;

export const metadata = {
  title: "ICEM ACM Student Chapter | Department of AI & Data Science",
  description: "Official portal of the ICEM ACM Student Chapter, Department of AI & Data Science, Indira College of Engineering and Management (ICEM), Pune.",
  icons: { icon, shortcut: icon, apple: icon },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  );
}
