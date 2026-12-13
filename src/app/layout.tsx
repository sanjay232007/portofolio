import type { Metadata } from "next";
import { Footer, Header } from "@/components/site/site-layout";
import "./globals.css";
import "./interactions.css";

export const metadata: Metadata = {
  icons: { icon: "/sanjay.svg" },
  title: {
    default: "Sanjay | Developer Portfolio",
    template: "%s | Sanjay",
  },
  description: "Explore Sanjay’s projects and interests in software development, machine learning, and full-stack web development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
