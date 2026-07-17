"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { NeuralBackground } from "./neural-background";
import { TypingAnimation } from "./typing-animation";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  const roles = [
    "Full-Stack Developer",
    "AI & Automation Engineer",
    "React / Next.js Developer",
    "Node.js Backend Developer",
    "Workflow Automation Specialist"
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden py-24"
    >
      {/* Premium Neural Background Animation */}
      <NeuralBackground />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03] dark:opacity-[0.07]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3.5 py-1 text-xs font-mono font-medium text-indigo-500 dark:border-indigo-400/20 dark:bg-indigo-400/5 dark:text-indigo-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
            </span>
            Available for Opportunities
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-foreground to-foreground/80 bg-clip-text text-transparent pb-1"
          >
            Hi, I'm <span className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-indigo-400 dark:to-purple-400">Abdul Qadeer</span>
          </motion.h1>

          {/* Typing Animation Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="max-w-2xl text-xl font-semibold sm:text-2xl md:text-3xl min-h-[1.5em]"
          >
            <TypingAnimation strings={roles} />
          </motion.h2>

          {/* Short Bio */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-sm text-muted-foreground/80 sm:text-base md:text-lg leading-relaxed font-normal"
          >
            I am a Full-Stack Developer specializing in Node.js/React applications and production AI automation systems (LLM agents, RAG pipelines, computer vision). Comfortable owning features from database schema to deployed UI.
          </motion.p>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex gap-4">
            <a
              href="https://github.com/qmian2117-byte"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border/80 bg-card p-2 text-muted-foreground hover:border-indigo-500 hover:text-indigo-500 transition-colors shadow-sm hover:shadow-md"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-qadeer-9991a1389"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border/80 bg-card p-2 text-muted-foreground hover:border-indigo-500 hover:text-indigo-500 transition-colors shadow-sm hover:shadow-md"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href="mailto:qmian2117@gmail.com"
              className="rounded-full border border-border/80 bg-card p-2 text-muted-foreground hover:border-indigo-500 hover:text-indigo-500 transition-colors shadow-sm hover:shadow-md"
              aria-label="Send Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <a href="#projects">
              <Button size="lg" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all duration-300">
                Explore My Work
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto font-semibold border-border hover:bg-muted/30">
                Get In Touch
              </Button>
            </a>
            <a href="/Abdul_Qadeer_CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto border border-dashed border-border text-muted-foreground hover:text-foreground hover:bg-transparent">
                <Download className="mr-1.5 h-4 w-4" />
                Resume (CV)
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
