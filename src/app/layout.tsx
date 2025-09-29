import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./responsive.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resume Helper | Modern Resume Builder",
  description: "Create stunning, professional resumes in minutes with our modern builder. Export to PDF, backup your progress, and land your dream job.",
  keywords: "resume builder, cv creator, job application, professional resume, pdf resume, modern resume, career development, job search",
  authors: [{ name: "Resume Helper" }],
  openGraph: {
    title: "Resume Helper | Modern Resume Builder",
    description: "Create stunning, professional resumes in minutes with our modern builder.",
    url: "https://resumehelper.com",
    siteName: "Resume Helper",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume Helper | Modern Resume Builder",
    description: "Create stunning, professional resumes in minutes with our modern builder.",
    creator: "@resumehelper",
  },
  metadataBase: new URL("https://resumehelper.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0ea5e9" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {/* Modern mesh gradient background */}
        <div className="mesh-gradient"></div>
        
        {/* Subtle noise texture for depth */}
        <div className="noise"></div>
        
        {children}
      </body>
    </html>
  );
}
