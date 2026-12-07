import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "QuadLearn | NULearn and study essentials",
    template: "%s | QuadLearn",
  },
  description:
    "QuadLearn supports National University Bangladesh students with NULearn, a repository of previous-year exam questions and answers, and academic essentials.",
  metadataBase: new URL("https://www.quadlearn.com"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
