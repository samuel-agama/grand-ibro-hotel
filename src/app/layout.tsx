import type { Metadata } from "next";
import { Montserrat, Karla } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: "Grand Ibro Hotel & Annex — Wuse Zone 5 / Jabi, Abuja",
  description:
    "Executive stays across Main Hotel (1960/2121 Michael Okpara St) and Annex (Plot 36 Sokode Crescent) in Abuja.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${karla.variable} scroll-smooth`}>
      <body className="bg-eclipse-daylight text-eclipse-void font-sans antialiased overflow-x-hidden selection:bg-eclipse-mist selection:text-eclipse-void">
        {children}
      </body>
    </html>
  );
}