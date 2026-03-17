import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A Gift For You 🎃",
  description: "Something special is waiting for you. Open it.",
  openGraph: {
    title: "A Gift For You 🎃",
    description: "Something special is waiting for you. Open it.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "A Birthday Gift",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A Gift For You 🎃",
    description: "Something special is waiting for you. Open it.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}