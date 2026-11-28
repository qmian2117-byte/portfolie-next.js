"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Cpu, GitBranch, Terminal, Sparkles, Database, Send } from "lucide-react";

interface AutomationCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
  gradient: string;
  features: string[];
}

const automationCards: AutomationCard[] = [
  {
    title: "LLM Agents & RAG Pipelines",
    description:
      "Deploying live multi-tool AI agents that handle end-to-end customer conversations, product Q&A, order workflows, and semantic catalog retrieval using vector databases.",
    icon: <Bot className="h-6 w-6 text-indigo-500" />,
    tags: ["OpenAI API", "Supabase pgvector", "RAG", "n8n"],
    gradient: "from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/10",
    features: [
      "Semantic retrieval with text-embedding-3-small & pgvector",
      "GPT-4o-mini multi-tool orchestration & web search",
      "Voice transcription & image-based verification",
      "Automated Instagram DM, Gmail & Sheets workflows"
    ]
  },
  {
    title: "BERT, NLP & ML Prediction Systems",
    description:
      "Engineering multimodal NLP and machine-learning pipelines combining transformer embeddings, named entity recognition, and structured market features.",
    icon: <Cpu className="h-6 w-6 text-indigo-500" />,
    tags: ["PyTorch", "BERT", "NER", "scikit-learn", "PCA"],
    gradient: "from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/10",
    features: [
      "BERT semantic representations & NER feature fusion",
      "OHLCV feature engineering & PCA dimensionality reduction",
      "SPIKE / CRASH / NEUTRAL market regime detection",
      "Class-imbalance handling & Precision/F1/ROC-AUC evaluation"
    ]
  },
  {
    title: "Computer Vision & Service Bridges",
    description:
      "Building high-precision Python computer-vision backends bridged seamlessly with Node.js/Express APIs for real-time production reliability.",
    icon: <GitBranch className="h-6 w-6 text-indigo-500" />,
    tags: ["MediaPipe", "OpenCV", "Python", "Node.js"],
    gradient: "from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/10",
    features: [
      "478-point 3D face mesh millimeter measurements",
      "98.28% validated pupillary-distance accuracy",
      "Head-pose, blur & lighting quality gates",
      "Multi-frame averaging & Node.js/Python bridge APIs"
    ]
  }
];

export function AIAutomation() {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section id="ai-automation" className="py-24 border-t border-border/40 bg-muted/20 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">AI &amp; Automation</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Harnessing language models, visual workflow nodes, and data scripts to eliminate manual operations.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {automationCards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={fadeInVariants}
              className="flex flex-col border border-border bg-card rounded-2xl overflow-hidden shadow-sm hover:border-indigo-500/20 hover:shadow-md hover:shadow-indigo-500/[0.01] transition-all duration-300 group"
            >
              {/* Card top banner with icon */}
              <div className={`h-24 bg-gradient-to-br ${card.gradient} flex items-center justify-start px-6 border-b border-border/20 relative`}>
                <div className="rounded-xl bg-background border border-border/60 p-2.5 shadow-sm dark:bg-muted/80 group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300">
                  {card.icon}
                </div>
                <Sparkles className="absolute right-6 top-6 h-4.5 w-4.5 text-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-indigo-500 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 font-normal">
                    {card.description}
                  </p>

                  {/* Bullet features list */}
                  <ul className="space-y-3.5 mb-6 text-xs sm:text-sm text-muted-foreground">
                    {card.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 font-normal">
                        <Terminal className="h-3.5 w-3.5 text-indigo-500/80 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/40 mt-auto">
                  {card.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded bg-muted px-2.5 py-0.5 text-[10px] font-mono font-semibold text-muted-foreground border border-border/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
