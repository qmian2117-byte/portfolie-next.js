"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, Award } from "lucide-react";

interface TimelineItem {
  id: number;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  description: string[];
}

const experienceData: TimelineItem[] = [
  {
    id: 1,
    title: "AI Engineer — Internship",
    subtitle: "LimeoX LLC",
    location: "Sargodha, Pakistan · On-site",
    date: "Sep 2026 – Present",
    description: [
      "Continuing production AI/ML engineering work at LimeoX LLC following the initial apprenticeship.",
      "Building and refining transformer-based NLP, LLM, and Retrieval-Augmented Generation (RAG) workflows for real-world applications."
    ],
  },
  {
    id: 2,
    title: "AI Engineer — Apprenticeship",
    subtitle: "LimeoX LLC",
    location: "Sargodha, Pakistan · On-site",
    date: "Jul 2026 – Aug 2026",
    description: [
      "Worked on AI/ML engineering tasks using PyTorch and transformer-based architectures, supporting LLM development and fine-tuning workflows.",
      "Contributed to Retrieval-Augmented Generation (RAG) pipeline work, integrating language models with external knowledge sources for context-aware outputs."
    ],
  },
  {
    id: 3,
    title: "MERN Stack Developer — Internship",
    subtitle: "Dafi Labs (in collaboration with EmpRadar.ai)",
    location: "Remote",
    date: "Jul 2026 – Aug 2026",
    description: [
      "Completed a MERN stack (MongoDB, Express.js, React, Node.js) internship as part of a 70+ member developer cohort, building hands-on experience with modern full-stack web development workflows.",
      "Collaborated with a distributed team on real-world development tasks, applying problem-solving and Node.js skills in a production-style project setting."
    ],
  },
  {
    id: 4,
    title: "Full Stack Developer — Internship",
    subtitle: "Glacier Digital",
    location: "Remote",
    date: "Jan 2026 – Mar 2026",
    description: [
      "Built and maintained responsive client websites (HTML, CSS, JavaScript, Node.js) integrated with backend REST APIs across 5+ live projects.",
      "Debugged and optimized front-end performance, resolving 15+ UI/UX issues reported by clients."
    ],
  },
  {
    id: 5,
    title: "Full-Stack Web Developer — Internship",
    subtitle: "Cortexis Solution Hub Pvt. Ltd.",
    location: "Remote",
    date: "Oct 2025 – Jan 2026",
    description: [
      "Built backend features and RESTful APIs in Node.js, collaborating directly with frontend developers for end-to-end integration.",
      "Identified and fixed 20+ bugs during testing, improving application stability ahead of release."
    ],
  },
  {
    id: 6,
    title: "Full-Stack Developer — Internship",
    subtitle: "DevelopersHub Corporation",
    location: "Islamabad, Pakistan · Remote",
    date: "Jul 2025 – Sep 2025",
    description: [
      "Developed and maintained web pages (HTML, CSS, JavaScript) following clean-code and team code-review practices.",
      "Supported backend integration tasks within an Agile team workflow."
    ],
  },
];

const educationData: TimelineItem[] = [
  {
    id: 1,
    title: "BS Computer Science",
    subtitle: "University of Education, Lahore",
    location: "Lahore, Pakistan",
    date: "2023 – Expected 2027",
    description: [
      "Core focus in C++, Object-Oriented Programming, Data Structures & Algorithms, Database Systems, Machine Learning, and Software Engineering.",
      "Languages: English, Urdu, and Punjabi."
    ],
  },
];

export function Timeline() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");
  const items = activeTab === "experience" ? experienceData : educationData;

  const tabVariants = {
    inactive: { scale: 0.96, opacity: 0.8 },
    active: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 25 } }
  };

  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section id="experience" className="py-24 border-t border-border/40 bg-muted/10 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience &amp; Education</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            My professional career path as an intern and my academic foundations.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex rounded-xl bg-background p-1.5 border border-border shadow-sm">
            <button
              onClick={() => setActiveTab("experience")}
              className={`relative flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                activeTab === "experience"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Experience
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`relative flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                activeTab === "education"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Education
            </button>
          </div>
        </div>

        {/* Timeline Flow */}
        <div className="relative border-l-2 border-border/60 ml-4 md:ml-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-12"
            >
              {items.map((item) => (
                <motion.div key={item.id} variants={cardVariants} className="relative pl-8 md:pl-10 group">
                  {/* Timeline Dot Indicator */}
                  <div className="absolute -left-[9px] top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-indigo-500 bg-background text-indigo-500 shadow-sm transition-all duration-300 group-hover:scale-115 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white">
                    {activeTab === "experience" ? (
                      <Briefcase className="h-2 w-2" />
                    ) : (
                      <GraduationCap className="h-2 w-2" />
                    )}
                  </div>

                  {/* Timeline Card */}
                  <div className="rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-indigo-500 transition-colors">
                            {item.title}
                          </h3>
                          {item.date.includes("Present") && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-indigo-500/90 dark:text-indigo-400/90 mt-1">
                          {item.subtitle}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5 md:items-end text-xs text-muted-foreground font-mono shrink-0">
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-md px-2.5 py-1 border border-border/30">
                          <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                          <span>{item.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-md px-2.5 py-1 border border-border/30">
                          <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3.5 text-sm text-muted-foreground leading-relaxed">
                      {item.description.map((bullet, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <Award className="h-4.5 w-4.5 text-indigo-500/80 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
