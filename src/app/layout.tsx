import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Milimo Limited | Block & Estate Management — Lower Clapton, London E5",
  description:
    "Modern, transparent block management, residential lettings, and estate care from Chatsworth Road, Hackney. Serving East London landlords and leaseholders since 2010.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C45D3A] selection:text-[#F6F3EC]">
        {children}
      </body>
    </html>
  );
}
