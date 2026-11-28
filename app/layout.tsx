import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Abdul Qadeer | AI Engineer & Full-Stack Developer",
    template: "%s | Abdul Qadeer",
  },
  description:
    "Portfolio of Abdul Qadeer, an AI Engineer and Full-Stack Developer based in Sargodha, Pakistan. Specializing in LLM agents, RAG pipelines, BERT/NLP, ML prediction models, Computer Vision, Node.js, React, and Next.js.",
  keywords: [
    "Abdul Qadeer",
    "AI Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "PyTorch",
    "BERT",
    "NLP",
    "RAG Pipelines",
    "LLM Agents",
    "n8n Automation",
    "MediaPipe",
    "OpenCV",
    "Next.js",
    "React",
    "Node.js",
    "Sargodha",
    "Pakistan",
  ],
  authors: [{ name: "Abdul Qadeer", url: "https://github.com/qmian2117-byte" }],
  creator: "Abdul Qadeer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://myportfolio-one-sand-gek0bmt5a4.vercel.app",
    title: "Abdul Qadeer | AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer & Full-Stack Developer building production LLM agents, RAG pipelines, BERT/NLP models, computer-vision APIs, and Next.js/Node.js applications.",
    siteName: "Abdul Qadeer Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Qadeer | AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer & Full-Stack Developer building production LLM agents, RAG pipelines, BERT/NLP models, computer-vision APIs, and Next.js/Node.js applications.",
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
