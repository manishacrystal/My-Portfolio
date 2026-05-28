import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manisha Dungdung | Associate Software Developer",
  description:
    "Premium developer portfolio for Manisha Dungdung, highlighting enterprise automation, Playwright frameworks, accessibility testing, CI/CD, backend engineering, and DRDO research experience.",
  keywords: [
    "Manisha Dungdung",
    "Associate Software Developer",
    "NICE",
    "Playwright",
    "Automation",
    "Accessibility Testing",
    "Localization Testing",
    "Backend Engineering",
    "DRDO",
  ],
  authors: [{ name: "Manisha Dungdung" }],
  creator: "Manisha Dungdung",
  openGraph: {
    title: "Manisha Dungdung | Enterprise Automation Developer",
    description:
      "Building reliable automation systems, scalable software solutions, and modern engineering workflows.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
