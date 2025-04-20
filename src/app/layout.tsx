import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Next.js + Django Book Catalog",
  description: "A sample application using Next.js frontend and Django backend",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-blue-600 text-white p-4">
          <div>
            <h1>BookShelf App</h1>
          </div>
        </header>
        {children}
        <footer className="bg-gray-100 p-4 mt-8">
          <div>
            <p>© 2025 BookShelf App - Next.js + Django Example</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
