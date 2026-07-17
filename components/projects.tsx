"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, GitFork, AlertCircle, Loader2, Search, Filter, Code } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface Project {
  name: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  stars?: number;
  forks?: number;
  isFeatured?: boolean;
}

const featuredProjects: Project[] = [
  {
    name: "AI-Face — 3D Facial Measurement API",
    description:
      "A computer-vision backend measuring facial dimensions in millimeters using MediaPipe's 478-point 3D face mesh. Validated 98.28% accuracy across a 100-trial benchmark.",
    tech: ["Node.js", "Express.js", "Python", "MediaPipe", "OpenCV"],
    githubUrl: "https://github.com/qmian2117-byte",
    isFeatured: true,
  },
  {
    name: "Instagram AI Automation Agent",
    description:
      "A live multi-tool AI agent automating Instagram DM conversations with a RAG catalog search pipeline (pgvector) and GPT-4o-mini tool orchestration.",
    tech: ["n8n", "OpenAI API", "Supabase", "pgvector", "Python"],
    githubUrl: "https://github.com/qmian2117-byte",
    isFeatured: true,
  },
  {
    name: "TaskFlow — Real-Time Manager",
    description:
      "A full-stack project management platform supporting real-time updates via Socket.io, task board status, team collaboration, and responsive UX.",
    tech: ["React.js", "Node.js", "Express.js", "Socket.io", "CSS3"],
    githubUrl: "https://github.com/qmian2117-byte",
    isFeatured: true,
  },
  {
    name: "AI Academy — LMS Platform & CMS",
    description:
      "An e-learning platform containing public course listings, instructor profiles, JWT authentication middleware, and instructor CRUD panel management.",
    tech: ["Node.js", "Express.js", "MySQL", "JWT", "REST APIs"],
    githubUrl: "https://github.com/qmian2117-byte",
    isFeatured: true,
  },
];

export function Projects() {
  const [activeTab, setActiveTab] = useState<"featured" | "github">("featured");
  const [githubProjects, setGithubProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "fullstack" | "backend" | "automation">("all");

  useEffect(() => {
    if (activeTab === "github" && githubProjects.length === 0) {
      setLoading(true);
      setError(null);
      fetch("/api/github")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load GitHub repositories.");
          return res.json();
        })
        .then((data) => {
          setGithubProjects(data);
        })
        .catch((err) => {
          setError(err.message || "Something went wrong.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [activeTab, githubProjects]);

  const projectsToDisplay = activeTab === "featured" ? featuredProjects : githubProjects;

  const filteredProjects = projectsToDisplay.filter((project) => {
    // 1. Filter by category
    if (selectedCategory !== "all") {
      const nameLower = project.name.toLowerCase();
      const descLower = project.description.toLowerCase();
      const techLower = project.tech.map((t) => t.toLowerCase());

      const isAI =
        techLower.some((t) => ["python", "n8n", "ai", "machine learning", "automation", "langchain"].includes(t)) ||
        nameLower.includes("ai") ||
        nameLower.includes("agent") ||
        descLower.includes("automation") ||
        descLower.includes("n8n") ||
        descLower.includes("agent");

      const isBackend =
        techLower.some((t) => ["node.js", "express.js", "postgresql", "prisma", "api", "fastapi"].includes(t)) ||
        descLower.includes("backend") ||
        descLower.includes("express") ||
        descLower.includes("api");

      const isFullStack = !isAI && !isBackend;

      if (selectedCategory === "automation" && !isAI) return false;
      if (selectedCategory === "backend" && !isBackend) return false;
      if (selectedCategory === "fullstack" && !isFullStack) return false;
    }

    // 2. Filter by search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchName = project.name.toLowerCase().includes(query);
      const matchDesc = project.description.toLowerCase().includes(query);
      const matchTech = project.tech.some((t) => t.toLowerCase().includes(query));
      return matchName || matchDesc || matchTech;
    }

    return true;
  });

  const getGradientForProject = (index: number) => {
    const gradients = [
      "from-indigo-500/10 via-indigo-500/5 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/10",
      "from-purple-500/10 via-purple-500/5 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/10",
      "from-blue-500/10 via-blue-500/5 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/10",
      "from-teal-500/10 via-teal-500/5 to-blue-500/10 dark:from-teal-500/20 dark:to-blue-500/10",
    ];
    return gradients[index % gradients.length];
  };

  const getProjectInitials = (name: string) => {
    return name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 3)
      .toUpperCase();
  };

  return (
    <section id="projects" className="py-24 border-t border-border/40 bg-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3.5" />
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Explore my technical designs. Switch between key featured works and dynamic public GitHub projects.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl bg-muted p-1.5 border border-border shadow-sm">
            <button
              onClick={() => {
                setActiveTab("featured");
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                activeTab === "featured"
                  ? "bg-background text-foreground shadow-sm font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Featured Work
            </button>
            <button
              onClick={() => {
                setActiveTab("github");
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                activeTab === "github"
                  ? "bg-background text-foreground shadow-sm font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              GitHub Repositories
            </button>
          </div>
        </div>

        {/* Search & Category Filter bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 border border-border/60 bg-muted/20 rounded-2xl p-4.5">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by title, stack, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-xs sm:text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-muted-foreground font-semibold flex items-center gap-1 mr-1">
              <Filter className="h-3 w-3" /> Filter Stack:
            </span>
            {(["all", "fullstack", "backend", "automation"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all ${
                  selectedCategory === cat
                    ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400"
                    : "border-border/60 bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat === "all" && "All"}
                {cat === "fullstack" && "Full-Stack"}
                {cat === "backend" && "Backend"}
                {cat === "automation" && "AI & Automation"}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-3" />
            <p className="text-sm font-mono">Fetching repositories from GitHub API...</p>
          </div>
        )}

        {/* Error Alert */}
        {error && !loading && (
          <div className="mx-auto max-w-md border border-destructive/20 bg-destructive/5 rounded-xl p-4 flex gap-3 text-destructive items-start mb-12">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm">Failed to Load Repositories</h4>
              <p className="text-xs mt-1 text-destructive/80 leading-relaxed font-normal">
                Could not connect to GitHub. Please check your network connection or explore featured work.
              </p>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => {
                  setGithubProjects([]);
                  setActiveTab("featured");
                }}
                className="mt-3 text-destructive border border-destructive/20 hover:bg-destructive/10"
              >
                Back to Featured
              </Button>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-between overflow-hidden border border-border bg-card rounded-2xl shadow-sm hover:border-indigo-500/20 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  {/* Top Premium Gradient Banner */}
                  <a
                    href="https://github.com/qmian2117-byte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full cursor-pointer"
                  >
                    <div className={`relative h-28 w-full bg-gradient-to-br ${getGradientForProject(idx)} flex items-center justify-center border-b border-border/20 font-mono text-indigo-500/25 dark:text-indigo-400/20 select-none text-2xl font-extrabold uppercase tracking-widest group-hover:scale-102 transition-transform duration-300`}>
                      <Code className="absolute left-3.5 top-3.5 h-4 w-4 opacity-35" />
                      {getProjectInitials(project.name)}
                    </div>
                  </a>

                  <div className="flex flex-col flex-1 p-5">
                    {/* Title & Icon */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <a
                        href="https://github.com/qmian2117-byte"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex-1 cursor-pointer"
                      >
                        <h3 className="font-bold text-base sm:text-lg text-foreground group-hover:text-indigo-500 group-hover/link:text-indigo-500 transition-colors">
                          {project.name}
                        </h3>
                      </a>
                      <GithubIcon className="h-4.5 w-4.5 text-muted-foreground shrink-0 mt-0.5" />
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 font-normal">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                      {project.tech.map((tag, tIdx) => (
                        <span
                           key={tIdx}
                           className="rounded bg-muted px-2.5 py-0.75 text-[10px] font-mono font-semibold text-muted-foreground border border-border/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer actions & stats */}
                    <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-auto">
                      {/* Stats (for GitHub) */}
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                        {project.stars !== undefined && project.stars > 0 && (
                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500 border-none" />
                            <span>{project.stars}</span>
                          </div>
                        )}
                        {project.forks !== undefined && project.forks > 0 && (
                          <div className="flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" />
                            <span>{project.forks}</span>
                          </div>
                        )}
                      </div>

                      {/* Links */}
                      <div className="flex gap-2">
                        <a
                          href="https://github.com/qmian2117-byte"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-border bg-card p-1.5 text-muted-foreground hover:border-indigo-500 hover:text-indigo-500 transition-colors shadow-sm"
                          title="GitHub Repository"
                        >
                          <GithubIcon className="h-4.5 w-4.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty Search Result */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="text-center py-16 border border-dashed border-border/80 rounded-2xl bg-muted/5">
            <p className="text-sm text-muted-foreground">No projects found matching your search options.</p>
          </div>
        )}
      </div>
    </section>
  );
}
