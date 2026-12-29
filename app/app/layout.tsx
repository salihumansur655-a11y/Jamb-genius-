
import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "JAMB Genius | Learn, Practice, Succeed",
  description:
    "Free JAMB preparation, learning resources, and CBT practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
