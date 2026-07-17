import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Abdul Qadeer | Full-Stack Web Developer & Software Engineer",
    template: "%s | Abdul Qadeer",
  },
  description:
    "Professional portfolio of Abdul Qadeer, a Full-Stack Web Developer and Junior Software Engineer based in Sargodha, Pakistan. Specializing in React, Next.js, Supabase, Node.js, and Prisma.",
  keywords: [
    "Abdul Qadeer",
    "Full-Stack Web Developer",
    "Junior Software Engineer",
    "Sargodha",
    "Pakistan",
    "Next.js Portfolio",
    "Prisma",
    "Supabase Auth",
    "React Developer",
  ],
  authors: [{ name: "Abdul Qadeer", url: "https://github.com/qmian2117-byte" }],
  creator: "Abdul Qadeer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abdulqadeer.dev",
    title: "Abdul Qadeer | Full-Stack Web Developer & Software Engineer",
    description:
      "Professional portfolio of Abdul Qadeer. Specializing in modern Next.js apps, Prisma, and Supabase integration.",
    siteName: "Abdul Qadeer Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Qadeer | Full-Stack Web Developer & Software Engineer",
    description:
      "Professional portfolio of Abdul Qadeer. Specializing in modern Next.js apps, Prisma, and Supabase integration.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
