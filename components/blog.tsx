"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowUpRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "Mastering Next.js 15 App Router & Server Components",
    excerpt:
      "A deep dive into server-side caching patterns, route segment configurations, streaming data fallbacks, and managing hydration states across layouts.",
    category: "Next.js",
    date: "July 12, 2026",
    readTime: "5 min read",
    slug: "nextjs-15-app-router-server-components",
  },
  {
    title: "Orchestrating Complex API Automations using n8n and Node.js",
    excerpt:
      "How to design webhook endpoints, write custom data mapping scripts in Javascript, handle async queue requests, and configure alert fallback loops.",
    category: "Automation",
    date: "June 28, 2026",
    readTime: "7 min read",
    slug: "orchestrating-api-automations-n8n-nodejs",
  },
  {
    title: "Database Performance Optimization with Prisma & PostgreSQL",
    excerpt:
      "Practical tips for writing performant queries, setting up composite database indexing, configuring connection pool limits, and debugging query bottlenecks.",
    category: "Database",
    date: "May 15, 2026",
    readTime: "6 min read",
    slug: "database-performance-optimization-prisma-postgresql",
  },
];

export function Blog() {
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
    <section id="blog" className="py-24 border-t border-border/40 bg-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Technical Blog</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Articles, tutorials, and design briefs about web performance, databases, and AI systems.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogPosts.map((post, idx) => (
            <motion.article
              key={idx}
              variants={fadeInVariants}
              className="flex flex-col justify-between p-6 border border-border bg-card rounded-2xl shadow-sm hover:border-indigo-500/20 hover:shadow-md hover:shadow-indigo-500/[0.01] transition-all duration-300 group cursor-pointer"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-lg bg-indigo-500/5 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 group-hover:text-indigo-500 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 font-normal line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-auto">
                <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                  <Clock className="h-3.5 w-3.5 text-indigo-500/80" />
                  <span>{post.readTime}</span>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-indigo-500 dark:text-indigo-400 group-hover:underline">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <div className="flex justify-center mt-12">
          <Button
            variant="outline"
            className="flex items-center gap-2 font-semibold border-border hover:bg-muted/30"
          >
            <BookOpen className="h-4 w-4 text-indigo-500" />
            Explore More Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
