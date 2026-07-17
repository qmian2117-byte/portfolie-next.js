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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeInVariants}
              className="flex flex-col justify-between p-6 border border-border bg-card rounded-2xl shadow-sm hover:border-indigo-500/20 hover:shadow-md hover:shadow-indigo-500/[0.01] transition-all duration-300 group"
            >
              <div>
                {/* Certification Icon Emblem */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="rounded-xl bg-indigo-500/5 p-3 text-indigo-500 shrink-0 dark:bg-indigo-500/10">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-indigo-500/80 uppercase">
                      {cert.issuer}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-indigo-500 transition-colors leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Details list */}
                <div className="space-y-2 mt-4 text-xs sm:text-sm text-muted-foreground border-t border-border/40 pt-4">
                  <div className="flex justify-between">
                    <span className="font-medium text-muted-foreground/75">Issue Date:</span>
                    <span className="font-semibold text-foreground/90">{cert.date}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
