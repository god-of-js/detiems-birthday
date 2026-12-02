import type { Metadata } from "next";
import { Caveat, Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const letter = Newsreader({
  variable: "--font-letter",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

const signature = Caveat({
  variable: "--font-signature-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "For you, 8 December",
  description: "A letter for your birthday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${letter.variable} ${body.variable} ${signature.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
