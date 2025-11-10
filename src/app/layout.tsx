import "./globals.css";
import Header from "@/components/header";
import { Metadata } from "next";
import { Dancing_Script } from "next/font/google";

export const metadata: Metadata = {
  title: "MyApp",
};

const geist = Dancing_Script({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.className}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
