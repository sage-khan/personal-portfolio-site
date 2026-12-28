import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site, links } from "@/data/site";
import "./globals.css";

// Antonio is the lettering of the SageQuest logo (SIL Open Font License, see src/fonts/Antonio-OFL.txt).
const antonio = localFont({
  src: "../fonts/Antonio-wght.ttf",
  variable: "--font-antonio",
  weight: "100 700",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sage Khan | AI & CyS Professional",
    template: "%s | Sage Khan",
  },
  description:
    "AI and security systems you can audit, on infrastructure you own. Consulting, training, research, books and the SageQuest podcast by Sage Khan, AI and cybersecurity professional and MSCA PhD researcher at the Universidad de Granada.",
  authors: [{ name: site.fullName, url: links.linkedin }],
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [{ url: "/images/og/default.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", creator: "@TheSageKhan", images: ["/images/og/default.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#103945",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Danyal Khan",
  alternateName: "Sage Khan",
  jobTitle: "AI and Cybersecurity Professional",
  url: site.url,
  image: `${site.url}/images/headshot.webp`,
  affiliation: { "@type": "CollegeOrUniversity", name: "Universidad de Granada", url: links.ugr },
  // Every profile of Dan's, so search engines tie them to one person; Vimeo and Rumble join once they hold public videos.
  sameAs: [
    links.linkedin, links.github, links.orcid, links.youtube, links.substack, links.medium, links.x,
    links.instagram, links.tiktok, links.facebook, links.linkedinPage, links.linkedinNewsletter, links.ugr, links.intelliwind,
    ...(site.mirrorsLive ? [links.vimeo, links.rumble] : []),
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${antonio.variable} ${montserrat.variable} h-full antialiased`}>
      <head>
        <script
          // Apply the saved or preferred theme before paint, so the page does not flash.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}if(location.pathname.indexOf('/es')===0){document.documentElement.lang='es'}}catch(e){}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-caption">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
