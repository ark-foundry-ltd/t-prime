import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "T-prime investment",
  description: "Real Estate",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {/* <link href="https://fonts.cdnfonts.com/css/dm-serif-display" rel="stylesheet" /> */}
        <link href="https://fonts.cdnfonts.com/css/cormorant-garamond" rel="stylesheet" />  
        <link href="https://fonts.cdnfonts.com/css/dm-sans" rel="stylesheet" />   
        <link href="https://fonts.cdnfonts.com/css/poppins" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
