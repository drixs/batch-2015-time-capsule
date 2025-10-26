import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "Next.js Starter by Drix Ponteres",
    description: "Built with TypeScript, Tailwind, and shadcn/ui",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "Next.js Starter by Drix Ponteres",
        description: "Built with TypeScript, Tailwind, and shadcn/ui",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="antialiased">
                <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    {children}
                </main>
            </body>
        </html>
    );
}
