import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { siteConfig } from "@/data/site";

const fredoka = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BadAsh Cookies | Custom Cookies for Every Celebration",
  description: siteConfig.description,
  openGraph: {
    title: "BadAsh Cookies | Custom Cookies for Every Celebration",
    description: siteConfig.description,
    type: "website",
    images: [
      {
        url: "https://images.pexels.com/photos/20526713/pexels-photo-20526713.jpeg?cs=srgb&fm=jpg&w=1200",
        width: 1200,
        height: 630,
        alt: "Beautifully decorated custom cookies from BadAsh Cookies",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-dark font-body">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
