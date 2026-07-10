import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../providers/theme-prroviders"

const manrope = Manrope({
  variable: "--font-manrope-sans",
  subsets: ["latin"],
  weight : ["400", "500", "600", "700"]
});

const inter = Inter({
  variable: "--font-inter-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "AgetnForce Marketing template - Acertinity UI Pro ",
  description: "AgentForce is the multipurpose makering template build with Next.js , TypeScript , Tailwind Css and montion for react ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased  bg-background text-foreground`}
    >
        
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
