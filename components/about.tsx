"use client";

import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { MapPin, Mail, Code, Sparkles, Terminal } from "lucide-react";

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 15, suffix: "+", label: "Projects Completed" },
  { value: 20, suffix: "+", label: "Technologies Mastered" },
  { value: 500, suffix: "+", label: "GitHub Contributions" },
  { value: 2, suffix: "", label: "Years Self-Learning/Coding" },
];

export function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const fadeInVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="about" className="py-24 border-t border-border/40 bg-muted/10 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About Me</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Get to know my engineering principles, professional focus, and core technical journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" ref={ref}>
          {/* Bio Story */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
            className="lg:col-span-7 flex flex-col gap-5.5"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              My Philosophy as a Developer
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              I am Abdul Qadeer, a Full-Stack Developer and AI &amp; Automation Engineer based in Sargodha, Pakistan.
              My engineering philosophy revolves around combining robust backend architectures, dynamic cloud systems,
              and elegant frontend design to build premium software products.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              I specialize in constructing highly scalable Next.js and React applications, designing efficient database systems 
              with PostgreSQL, Supabase, and Prisma ORM, and engineering secure Node.js &amp; Express REST APIs.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Additionally, I am passionate about AI and workflow automation—deploying autonomous AI agents, orchestrating complex 
              workflows in n8n, scripting Python pipelines, and implementing Machine Learning frameworks (computer vision, deep learning). I adhere to clean code, 
              SOLID principles, and reusable architectures to build scalable, production-grade applications.
            </p>

            {/* Quick Personal Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
              <div className="flex items-center gap-3 border border-border/50 bg-card rounded-xl p-3 shadow-sm hover:border-indigo-500/20 transition-all duration-300">
                <MapPin className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Location</div>
                  <div className="text-sm font-semibold text-foreground">Sargodha, Pakistan</div>
                </div>
              </div>
              <div className="flex items-center gap-3 border border-border/50 bg-card rounded-xl p-3 shadow-sm hover:border-indigo-500/20 transition-all duration-300">
                <Mail className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Email Address</div>
                  <a href="mailto:qmian2117@gmail.com" className="text-sm font-semibold text-foreground hover:text-indigo-500 transition-colors">
                    qmian2117@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 border border-border/50 bg-card rounded-xl p-3 shadow-sm hover:border-indigo-500/20 transition-all duration-300">
                <Code className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Focus Area</div>
                  <div className="text-sm font-semibold text-foreground">Full-Stack &amp; AI Automation</div>
                </div>
              </div>
              <div className="flex items-center gap-3 border border-border/50 bg-card rounded-xl p-3 shadow-sm hover:border-indigo-500/20 transition-all duration-300">
                <Terminal className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Core Stack</div>
                  <div className="text-sm font-semibold text-foreground">Next.js, Prisma, n8n, Python</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center text-center p-6 border border-border bg-card rounded-xl shadow-sm hover:border-indigo-500/30 hover:shadow-indigo-500/2 transition-all duration-300 group"
              >
                <div className="text-3xl font-extrabold text-foreground group-hover:text-indigo-500 transition-colors">
                  {inView ? (
                    <CountUp start={0} end={stat.value} duration={2} separator="," />
                  ) : (
                    0
                  )}
                  {stat.suffix}
                </div>
                <div className="text-xs text-muted-foreground mt-2 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
