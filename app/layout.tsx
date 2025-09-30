
import type { Metadata } from "next";
import { QuickSand } from "@/src/fonts/fonts";


//@ts-ignore
import "@/src/assets/css/globals.css"
import { Header } from "@/src/components/layout/Header";

export const metadata: Metadata = {
  title: 'Next-Level Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body className={`${QuickSand.className} antialiased`}>

        <Header />

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
