import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bondhon — Modern Muslim Matrimony",
  description: "Where dignified families find lifelong companionship.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FAF6F0] text-[#4A0E17]">
        {children}
      </body>
    </html>
  );
}
