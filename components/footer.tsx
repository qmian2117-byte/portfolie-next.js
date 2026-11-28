"use client";

import Link from "next/link";
import { Mail, ArrowUp, Phone, MapPin, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/40 bg-card py-16 text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border/40 mb-10">
          {/* Brand/Bio Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href="#home"
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground transition-all duration-300 hover:scale-102 group w-fit"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-[1.5px] shadow-sm">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-background text-[12px] font-extrabold text-indigo-500 dark:text-indigo-400 group-hover:bg-gradient-to-tr group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                  AQ
                </div>
              </div>
              <span className="font-semibold tracking-tight text-foreground group-hover:text-indigo-500 transition-colors">
                Abdul Qadeer
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal max-w-sm">
              AI Engineer &amp; Full-Stack Developer specializing in LLM agents, RAG pipelines, BERT/NLP, ML prediction models, computer vision, and Node.js/Next.js applications.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Navigation</h4>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-sm text-muted-foreground">
              <Link href="#home" className="hover:text-indigo-500 transition-colors">
                Home
              </Link>
              <Link href="#about" className="hover:text-indigo-500 transition-colors">
                About Me
              </Link>
              <Link href="#skills" className="hover:text-indigo-500 transition-colors">
                Skills &amp; Stack
              </Link>
              <Link href="#experience" className="hover:text-indigo-500 transition-colors">
                Timeline
              </Link>
              <Link href="#projects" className="hover:text-indigo-500 transition-colors">
                Projects List
              </Link>
            </nav>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Contact Info</h4>
            <div className="flex flex-col gap-3 text-xs sm:text-sm text-muted-foreground font-normal">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-indigo-500" />
                <span>Sargodha, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-indigo-500" />
                <a href="tel:+923428762481" className="hover:text-indigo-500 transition-colors">
                  +92 342 8762481
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-indigo-500" />
                <a href="mailto:qmian2117@gmail.com" className="hover:text-indigo-500 transition-colors">
                  qmian2117@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-indigo-500" />
                <a href="/Abdul_Qadeer_CV.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-colors">
                  Download CV / Resume
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright text */}
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Abdul Qadeer. All rights reserved.
          </p>

          {/* Socials & Top Actions */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/qmian2117-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-indigo-500 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-qadeer-9991a1389"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-indigo-500 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:qmian2117@gmail.com"
                className="text-muted-foreground hover:text-indigo-500 transition-colors"
                aria-label="Email Address"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

            <span className="h-4 w-[1px] bg-border/60" />

            {/* Back to top scroll button */}
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-xl h-8.5 w-8.5 text-muted-foreground hover:border-indigo-500 hover:text-indigo-500 shadow-sm border-border/80"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
