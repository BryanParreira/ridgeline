import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import MobileCallBar from "@/components/MobileCallBar";
import ScrollProgress from "@/components/ScrollProgress";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import PointerFX from "@/components/PointerFX";
import CookieConsent from "@/components/CookieConsent";
import WebMcp from "@/components/WebMcp";
import { SITE_URL, businessSchema, websiteSchema } from "@/lib/site";

const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Roofing Contractor in Austin, MN | RidgeLine Roofing",
    template: "%s",
  },
  description:
    "Austin, MN roofing contractor for roof repair, replacement, storm damage and commercial roofs. Locally owned, free inspections. Call (507) 440-8756.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "RidgeLine Roofing",
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "RidgeLine Roofing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roofing Contractor in Austin, MN | RidgeLine Roofing",
    description: "Locally owned residential, commercial and storm-damage roofing in Austin, MN. 20+ years. Free inspections. Call (507) 440-8756.",
    images: ["/og.jpg"],
  },
  applicationName: "RidgeLine Roofing",
  category: "Roofing contractor",
  formatDetection: { telephone: true, address: true },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
      </head>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-DHJQWMHV2E" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});try{var c=localStorage.getItem('rl_consent');if(c==='granted'||c==='denied')gtag('consent','update',{analytics_storage:c});}catch(e){}gtag('js',new Date());gtag('config','G-DHJQWMHV2E');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <AnalyticsEvents />
        <ScrollProgress />
        <PointerFX />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
        <MobileCallBar />
        <CookieConsent />
        <WebMcp />
      </body>
    </html>
  );
}
