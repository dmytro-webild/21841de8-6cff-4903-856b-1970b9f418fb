import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'PurityCheck Smart Cap | Know Your Water Instantly',
  description: 'Analyze your water purity in seconds with the PurityCheck Smart Cap. Real-time pH, contaminant, and bacteria testing for your safety.',
  openGraph: {
    "title": "PurityCheck Smart Cap",
    "description": "Analyze your water purity in seconds.",
    "siteName": "PurityCheck"
  },
};

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
