"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  logo: string;
}

const certifications: Certification[] = [
  {
    title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    date: "2025",
    credentialId: "MS-AZ-AI-900",
    verifyUrl: "https://learn.microsoft.com/credentials",
    logo: "Azure",
  },
  {
    title: "5-Day AI Agents Intensive",
    issuer: "Kaggle x Google",
    date: "2026",
    credentialId: "KAG-GOOG-AI-2026",
    verifyUrl: "https://www.kaggle.com",
    logo: "Kaggle",
  },
];

export function Certifications() {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="certifications" className="py-24 border-t border-border/40 bg-muted/10 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Certifications</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Professional milestones validating my competencies in cloud architectures, programming languages, and framework APIs.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeInVariants}
              className="relative overflow-hidden flex flex-col justify-between p-6 border border-border/80 bg-card/80 backdrop-blur-sm rounded-2xl shadow-sm hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity" />
              <div>
                {/* Certification Icon Emblem */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/15 border border-indigo-500/20 p-3 text-indigo-500 shrink-0">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-indigo-500 uppercase">
                      {cert.issuer}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-indigo-500 transition-colors leading-snug mt-0.5">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Details list */}
                <div className="flex items-center justify-between mt-4 text-xs sm:text-sm text-muted-foreground border-t border-border/40 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium text-xs">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Verified Credential
                  </span>
                  <span className="font-mono text-xs font-semibold text-foreground/90 bg-muted px-2.5 py-0.5 rounded-md">
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
