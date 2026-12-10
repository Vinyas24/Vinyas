export type Project = {
  id: string;
  fig: string;
  name: string;
  discipline: string;
  problem: string;
  body: string;
  caveat: string;
  stack: string[];
  metric: { value: string; unit: string; label: string; note: string };
  repo: string;
  demo?: string;
  sticker: string;
};

export const projects: Project[] = [
  {
    id: "rag",
    fig: "Fig. 01",
    name: "Enterprise RAG Knowledge Engine",
    discipline: "Retrieval / Python",
    problem:
      "The answers were already in 400 PDFs. Finding one took a Slack message and the person who remembered.",
    body:
      "An ingestion worker parses PDF, DOCX, Markdown and TXT, chunks on boundaries, and keeps character offsets so every answer cites the exact source line. Queries fan out to Pinecone and PostgreSQL BM25, merge through RRF, rerank, then answer.",
    caveat:
      "Honest limit: retrieval quality is measured on a 42-question set I wrote myself. It is not a public benchmark.",
    stack: ["Python", "FastAPI", "Pinecone", "PostgreSQL", "Docker"],
    metric: {
      value: "24.6",
      unit: "ms",
      label: "p50 retrieval",
      note: "hybrid dense + BM25 · 42-question eval",
    },
    repo: "https://github.com/Vinyas24/Enterprise-RAG-Knowledge-Engine",
    sticker: "hybrid · RRF",
  },
  {
    id: "mcp",
    fig: "Fig. 02",
    name: "Java MCP Developer Tooling Server",
    discipline: "Java / Tooling",
    problem:
      "LLM clients could read my code but not safely touch my database. I gave them one narrow, audited door.",
    body:
      "Nine Model Context Protocol tools over stdio or Streamable HTTP. Every call goes through the same funnel: identity, permission floor, rate limit, argument binding, then a path or SQL check. Virtual threads run calls concurrently with one deadline and real cancellation.",
    caveat:
      "Honest limit: the SQL guard is a parser plus a read-only database role, not a proof. Reads can still be expensive.",
    stack: ["Java 21", "Spring Boot", "MCP SDK", "Jackson", "PostgreSQL"],
    metric: {
      value: "3,831",
      unit: "calls/s",
      label: "at 64 clients",
      note: "p99 46.4 ms · 9 tools · 194 tests",
    },
    repo: "https://github.com/Vinyas24/MCP-Developer-Tooling-Server",
    sticker: "9 tools · 1 funnel",
  },
  {
    id: "url",
    fig: "Fig. 03",
    name: "Distributed URL Shortener",
    discipline: "Distributed systems / Java",
    problem:
      "Short links are easy. Keeping them fast while two replicas, Redis and a batch writer disagree is the actual job.",
    body:
      "Two Spring Boot replicas behind Nginx. Snowflake-style 64-bit IDs in Base62, cache-aside Redis with negative caching and fail-open reads, Lua token buckets at the edge, and click analytics drained in 500 ms batches.",
    caveat:
      "Honest limit: these numbers come from one commodity Linux host running the full Compose stack, not a multi-region deployment.",
    stack: ["Java 21", "Spring Boot", "Redis", "PostgreSQL", "Nginx", "Docker"],
    metric: {
      value: "4.12",
      unit: "ms",
      label: "p95 at 500 rps",
      note: "0.00% errors · k6 · 2 replicas",
    },
    repo: "https://github.com/Vinyas24/Distributed-URL-Shortener",
    demo: "https://mini-url.vercel.app",
    sticker: "302 · fail open",
  },
];

export const timeline = [
  {
    when: "2022 — 2026",
    title: "B.E. Computer Science & Engineering",
    where: "Shri Madhwa Vadiraja Institute of Technology and Management (VTU), Udupi",
    detail: "CGPA 8.1 / 10. Databases, operating systems, networks, and enough maths to be dangerous.",
  },
  {
    when: "Feb — Jun 2026",
    title: "Java Full Stack, KodNest",
    where: "Bengaluru",
    detail:
      "Project-based training: Java, Spring Boot, SQL, React, REST. Maven, Git and Postman on real layered applications.",
    indent: true,
  },
  {
    when: "Nov 2025 — 2026",
    title: "Three systems built",
    where: "RAG engine · MCP server · URL shortener",
    detail:
      "Benchmarked, containerised and tested — 484, 194 and 154 automated tests respectively. Two still run in Docker on this laptop.",
  },
  {
    when: "Next",
    title: "You",
    where: "Java backend or AI-infrastructure team, Bengaluru or remote",
    detail: "I would like to work on a system where the p99 is someone's actual problem.",
    next: true,
  },
];

export type SkillCategory = "Languages" | "Backend" | "Data" | "AI + Infra";

export type Skill = {
  label: string;
  meta?: string;
  cat: SkillCategory;
  scale?: "sm" | "md" | "lg";
  rotation: number;
};

export const skills: Skill[] = [
  { label: "Java", meta: "21", cat: "Languages", scale: "lg", rotation: -5 },
  { label: "Python", meta: "3.12", cat: "Languages", scale: "md", rotation: 3 },
  { label: "SQL", meta: "SQL:2016", cat: "Languages", rotation: -2 },
  { label: "TypeScript", cat: "Languages", scale: "sm", rotation: 6 },
  { label: "Bash", cat: "Languages", scale: "sm", rotation: -4 },
  { label: "Spring Boot", meta: "4", cat: "Backend", scale: "lg", rotation: 4 },
  { label: "FastAPI", cat: "Backend", rotation: -3 },
  { label: "REST", meta: "HTTP/1.1", cat: "Backend", scale: "sm", rotation: 2 },
  { label: "MCP", meta: "9 tools", cat: "Backend", rotation: -6 },
  { label: "JUnit 5", meta: "Mockito", cat: "Backend", scale: "sm", rotation: 5 },
  { label: "PostgreSQL", meta: "5432", cat: "Data", scale: "lg", rotation: -4 },
  { label: "Redis", meta: "6379", cat: "Data", rotation: 2 },
  { label: "Kafka", meta: "9092", cat: "Data", rotation: -5 },
  { label: "Pinecone", cat: "Data", scale: "sm", rotation: 3 },
  { label: "BM25", meta: "GIN", cat: "Data", scale: "sm", rotation: -2 },
  { label: "Docker", meta: "compose", cat: "AI + Infra", rotation: 4 },
  { label: "LangChain", cat: "AI + Infra", scale: "md", rotation: -3 },
  { label: "GitHub Actions", meta: "CI", cat: "AI + Infra", scale: "sm", rotation: 5 },
];
