import { NextResponse } from "next/server";

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
}

const fallbackRepos = [
  {
    name: "agency-site",
    description: "Full Stack Agency Portfolio built with Next.js, Supabase, and Prisma.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    githubUrl: "https://github.com/qmian2117",
    stars: 8,
    forks: 2,
  },
  {
    name: "ecommerce-dashboard",
    description: "React and Node.js-based analytical sales dashboard with charts.",
    tech: ["React", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/qmian2117",
    stars: 5,
    forks: 1,
  },
  {
    name: "portfolio-nextjs",
    description: "Beautiful personal portfolio template showcasing projects and achievements.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/qmian2117",
    stars: 6,
    forks: 3,
  },
];

let cachedRepos: any[] = [];
let cacheTime = 0;
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes cache

export async function GET() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "qmian2117-byte";

  const now = Date.now();
  if (cachedRepos.length > 0 && now - cacheTime < CACHE_DURATION) {
    return NextResponse.json(cachedRepos);
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`, {
      headers: {
        "User-Agent": "Nextjs-Portfolio-App",
      },
      next: { revalidate: 900 }, // 15 minutes page-level fetch cache
    });

    if (!res.ok) {
      console.warn(`GitHub API request failed with status: ${res.status}. Using local mock fallbacks.`);
      return NextResponse.json(fallbackRepos);
    }

    const repos = (await res.json()) as GithubRepo[];
    if (!Array.isArray(repos)) {
      return NextResponse.json(fallbackRepos);
    }

    const formattedRepos = repos
      .filter((repo) => !repo.fork)
      .map((repo) => {
        // Map common languages to technology tags
        const tech = ["GitHub"];
        if (repo.language) {
          tech.push(repo.language);
        }
        if (repo.name.toLowerCase().includes("next")) {
          tech.push("Next.js");
        } else if (repo.name.toLowerCase().includes("react")) {
          tech.push("React");
        }

        return {
          name: repo.name,
          description: repo.description || "No description provided.",
          tech,
          githubUrl: "https://github.com/qmian2117-byte",
          liveUrl: repo.homepage || undefined,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
        };
      })
      // Sort by stars descending, then forks descending
      .sort((a, b) => b.stars - a.stars || b.forks - a.forks)
      .slice(0, 6);

    cachedRepos = formattedRepos;
    cacheTime = now;

    return NextResponse.json(formattedRepos);
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return NextResponse.json(fallbackRepos);
  }
}
