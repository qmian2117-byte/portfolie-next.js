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
    title: "Web Developer (Remote)",
    subtitle: "Glacier Agency",
    location: "Remote",
    date: "Jan 2026 - Mar 2026",
    description: [
      "Built and maintained responsive client websites (HTML, CSS, JavaScript, Node.js) integrated with backend REST APIs across 5+ live projects.",
      "Debugged and optimized front-end performance, resolving 15+ UI/UX issues reported by clients.",
      "Collaborated closely with cross-functional project teams to deliver elegant client portfolio designs."
    ],
  },
  {
    id: 2,
    title: "Software Developer Intern",
    subtitle: "Coetexis Solution Hub Pvt. Ltd.",
    location: "Pakistan (Hybrid)",
    date: "Oct 2025 - Jan 2026",
    description: [
      "Built backend features and RESTful APIs in Node.js, collaborating directly with frontend developers for end-to-end integration.",
      "Identified and fixed 20+ bugs during staging testing, improving application stability ahead of release."
    ],
  },
  {
    id: 3,
    title: "Assistant Web Developer (Intern)",
    subtitle: "DeveloperHub.com",
    location: "Pakistan",
    date: "2024 - 2025",
    description: [
      "Developed and maintained responsive web pages (HTML, CSS, JavaScript) following clean-code principles and team code-review practices.",
      "Supported backend integration tasks within an Agile team workflow environment."
    ],
  },
];

const educationData: TimelineItem[] = [
  {
    id: 1,
    title: "BS Computer Science",
    subtitle: "University of Education, Pakistan",
    location: "Pakistan",
    date: "2023 - Expected 2027",
    description: [
      "Studying core programming paradigms: Data Structures, Algorithms, Software Engineering, Database Systems, and Object-Oriented Programming.",
      "Applying software engineering methodologies in Agile-driven academic project environments."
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
                  <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm hover:border-indigo-500/25 hover:shadow-md hover:shadow-indigo-500/[0.01] transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-indigo-500 transition-colors">
                          {item.title}
                        </h3>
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
