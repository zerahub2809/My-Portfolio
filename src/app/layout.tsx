import type { Metadata } from "next";
import { portfolio } from "@/config/portfolio";
import "./globals.css";

const description = `${portfolio.name} creates thoughtful websites, digital products and interactive web experiences.`;
export const metadata: Metadata = {
  title: `${portfolio.name} — Front-End Developer`,
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: { title: `${portfolio.name} — Front-End Developer`, description, type: "website" },
  twitter: { card: "summary_large_image", title: `${portfolio.name} — Front-End Developer`, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
