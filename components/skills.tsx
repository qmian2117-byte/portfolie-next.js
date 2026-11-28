"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Settings, Brain } from "lucide-react";

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "AI & Automation",
    icon: <Brain className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "OpenAI API", level: 92 },
      { name: "RAG Pipelines", level: 90 },
      { name: "LLM Agents", level: 90 },
      { name: "n8n Workflow Automation", level: 90 },
      { name: "Supabase (pgvector) & Embeddings", level: 88 },
    ],
  },
  {
    title: "Machine Learning & NLP",
    icon: <Brain className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "Python (NumPy, Pandas)", level: 90 },
      { name: "PyTorch & Transformers", level: 85 },
      { name: "BERT / NLP / NER", level: 88 },
      { name: "scikit-learn & PCA", level: 85 },
      { name: "Deep Learning / MediaPipe / OpenCV", level: 85 },
    ],
  },
  {
    title: "Backend Development",
    icon: <Server className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "REST APIs", level: 90 },
      { name: "PostgreSQL & MySQL", level: 85 },
      { name: "MongoDB", level: 82 },
    ],
  },
  {
    title: "Frontend Development",
    icon: <Code2 className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "React.js / Next.js", level: 90 },
      { name: "Vue.js", level: 78 },
      { name: "JavaScript", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    title: "CS Fundamentals",
    icon: <Database className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "C++", level: 85 },
      { name: "Object-Oriented Programming", level: 90 },
      { name: "Data Structures & Algorithms", level: 85 },
    ],
  },
  {
    title: "Tools & Ecosystem",
    icon: <Settings className="h-5 w-5 text-indigo-500" />,
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Claude Code", level: 95 },
      { name: "GitHub Copilot", level: 95 },
      { name: "Agile Teamwork", level: 90 },
    ],
  },
];

export function Skills() {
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
    <section id="skills" className="py-24 border-t border-border/40 bg-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Skills &amp; Expertise</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            A structured breakdown of my full-stack programming competencies, database architectures, and AI systems expertise.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={fadeInVariants}
              className="p-6 border border-border bg-card rounded-2xl shadow-sm hover:border-indigo-500/20 hover:shadow-md hover:shadow-indigo-500/[0.01] transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-border/40 pb-4 mb-5">
                <div className="rounded-lg bg-indigo-500/5 p-2 shrink-0 dark:bg-indigo-500/10">
                  {category.icon}
                </div>
                <h3 className="text-base font-bold text-foreground">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-foreground/90">{skill.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    {/* Skill progress bar container */}
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full dark:from-indigo-400 dark:to-indigo-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
