import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "International Conference on Sustaining Mountain Ecosystems Amid Climate Change",
  description:
    "International conference hosted by the Department of Environmental Science, Kathmandu University, 21–23 March 2027 in Dhulikhel, Nepal.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* Keep the same site header and footer on every route. */}
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
