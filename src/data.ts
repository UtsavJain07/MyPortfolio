import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiLangchain,
  SiLanggraph,
  SiModelcontextprotocol,
  SiPython,
} from "react-icons/si";
import {
  TbBrandAws,
  TbChartDots3,
  TbDatabaseSearch,
  TbGavel,
  TbListCheck,
  TbRobot,
  TbTargetArrow,
  TbTestPipe,
} from "react-icons/tb";

// Every fact on this page comes from the v6 resumes (ResumeDec26/v6). Keep them in step:
// numbers are never rounded, model names are families only, and the NDA project is only
// ever called "Greenfield RL Environments".

export const PROFILE = {
  name: "Utsav Jain",
  email: "utsav108jain@gmail.com",
  github: "https://github.com/UtsavJain07",
  linkedin: "https://www.linkedin.com/in/utsavjain3456",
  resume: "/Utsav_Jain_Resume.pdf",
  location: "Gurugram, India",
};

export const SECTIONS = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "work", label: "work" },
  { id: "stack", label: "stack" },
  { id: "contact", label: "contact" },
];

export const ROLES = ["AI Engineer", "GenAI Developer", "Software Engineer"];

export const ABOUT =
  "Software Engineer with 3 years at Ethara AI, building Generative AI and Agentic AI systems: multi-agent workflows, RAG applications, and the LLM evaluations that decide when they are ready to ship. I built GenKit, a multi-agent pipeline that turns a product spec into a verified RL task, and the QC tool my whole team reviews with. I develop in Python with FastAPI, Docker and CI/CD, measure accuracy, reliability and cost, and have led a 10-person team.";

export type Metric = {
  value: number;
  decimals: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export const METRICS: Metric[] = [
  { value: 3, decimals: 0, label: "years at Ethara AI on LLM evaluation, agents and RL environments" },
  { value: 2835, decimals: 0, label: "adversarial probes against Warden with 0 leaks; a naive RAG leaked on 99.3% of them" },
  { value: 0.8, decimals: 2, label: "CiteVet F1 on 104 hand-labelled references, vs 0.65 for the best other tool" },
  { value: 85, prefix: "~", suffix: "%", decimals: 0, label: "lower per-task review cost with my QC tool's lean mode" },
];

export const SKILLS = [
  {
    key: "build",
    title: "Build",
    description:
      "Generative and agentic AI systems: multi-agent workflows, tool calling, RAG and MCP, on Python and FastAPI backends that ship through Docker and CI/CD.",
    tags: ["Python", "FastAPI", "LangGraph", "LangChain", "AI Agents", "Multi-Agent Systems", "Tool Calling", "MCP", "RAG", "Docker", "AWS"],
  },
  {
    key: "evaluate",
    title: "Evaluate",
    description:
      "LLM evaluations, rubric verifiers and benchmarks that measure accuracy, safety and cost, and decide when a model, an agent or a task is ready to ship.",
    tags: ["LLM Evaluation", "LLM-as-Judge", "RAGAS", "DeepEval", "Rubric Design", "Benchmark Design", "pass@k", "SFT / RLHF / RLVR data", "Guardrails"],
  },
];

export type ExperienceEntry = {
  hash: string;
  head: boolean;
  when: string;
  title: string;
  org: string;
  body: string;
  link?: { href: string; label: string };
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    hash: "a3f9c21",
    head: true,
    when: "Feb 2024 → now",
    title: "Software Engineer (LLM Agents, Evaluation and RL Environments)",
    org: "Ethara AI",
    body: "Built GenKit, a multi-agent pipeline that turns a product spec into a verified RL task, and the team's QC tool. Led a 10-member team building coding-agent RL environments, benchmarked coding agents from 6 frontier model families, and reviewed 2,000+ SFT, RLHF and RLVR submissions as Quality Lead across 5 workstreams and 50+ projects.",
  },
  {
    hash: "5d02e7b",
    head: false,
    when: "2024",
    title: "Paper: Automate Personal Voice-Based Assistant Using Python",
    org: "IEEE ASIANCON 2024",
    body: "Published at IEEE ASIANCON 2024 and indexed on IEEE Xplore.",
    link: { href: "https://ieeexplore.ieee.org/document/10838003", label: "read on IEEE Xplore" },
  },
  {
    hash: "8c41b9e",
    head: false,
    when: "2024",
    title: "B.Tech, Computer Science Engineering (Artificial Intelligence)",
    org: "Medicaps University, Indore",
    body: "Graduated with a CGPA of 8.81 / 10.",
  },
];

export type Project = {
  name: string;
  image: string;
  category: string;
  detail: string;
  tools: string[];
  repo?: string;
  nda?: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "Warden",
    image: "/images/projects/warden.jpg",
    category: "Permission-aware multi-tenant RAG",
    detail:
      "A RAG service where users can't retrieve, be answered from, or hit cached answers from documents they can't read: access rules compile to Qdrant filters and every hit is rechecked. An adversarial evaluation with a worst-case LLM that echoes its whole prompt found 0 leaks in 2,835 probes, vs 99.3% for a naive RAG. 1,097 tests.",
    tools: ["Python", "FastAPI", "Qdrant", "Redis", "Docker", "Hypothesis", "pytest"],
    repo: "https://github.com/UtsavJain07/warden-permission-aware-rag",
  },
  {
    name: "CiteVet",
    image: "/images/projects/citevet.jpg",
    category: "Hallucinated-citation checker · open source",
    detail:
      "Checks each reference in a .bib file or PDF against 6 scholarly databases for invented works and wrong authors, years or DOIs. A bounded LLM agent can pick up to 3 extra searches, but only deterministic checks can accept a match. F1 0.80 vs 0.65 for the best of six tools on 104 hand-labelled references. On PyPI, as a GitHub Action and in Docker.",
    tools: ["Python", "LLM Agents", "LLM-as-Judge", "FastAPI", "Docker", "GitHub Actions"],
    repo: "https://github.com/UtsavJain07/CiteVet",
  },
  {
    name: "GenKit",
    image: "/images/projects/genkit.jpg",
    category: "Ethara AI · multi-agent RL task pipeline",
    detail:
      "Turns a URL, product spec or idea into a verified RL task: Claude agents write the spec, tests and rubric, a GPT model audits them, coding agents attempt the task (pass@8) to set its difficulty, and a builder agent ships a golden app that must score 1.0. About 150 modules and 880 tests.",
    tools: ["Python", "Multi-Agent Systems", "Claude", "pass@k", "Docker"],
    nda: true,
  },
  {
    name: "Greenfield RL Environments",
    image: "/images/projects/rl-environments.jpg",
    category: "Ethara AI · coding-agent RL environments",
    detail:
      "Led a 10-member team building RL environments in which coding agents build full-stack web apps from a spec, graded by Playwright, pytest and an LLM-as-judge rubric. Wrote the team's guidelines, QC'd 60 tasks, and built the QC tool the whole team adopted: 40 checks across 6 layers plus LLM reviewer agents.",
    tools: ["RL Environments", "Playwright", "pytest", "LLM-as-Judge", "Rubric Design", "Team Lead"],
    nda: true,
  },
  {
    name: "Coding-Agent Benchmarks",
    image: "/images/projects/benchmarks.jpg",
    category: "Ethara AI · model benchmarking",
    detail:
      "Benchmarked coding agents from 6 frontier model families (Claude, GPT, Kimi, GLM, MiniMax, Qwen) on 100+ trajectories scored by pytest in Docker. Designed rubric verifiers for 11 open-source repositories (Grafana, MinIO, k6), calibrated so the target model (Claude Sonnet) failed ≥25% of mandatory criteria while golden patches passed 100%.",
    tools: ["Benchmark Design", "Rubric Verifiers", "pytest", "Docker"],
    nda: true,
  },
];

export type Tech = { name: string; icon: IconType; color: string };

export const STACK: { key: string; label: string; size: number; duration: number; items: Tech[] }[] = [
  {
    key: "agents",
    label: "Agentic AI",
    size: 0.4,
    duration: 40,
    items: [
      { name: "AI Agents", icon: TbRobot, color: "#c2a4ff" },
      { name: "LangGraph", icon: SiLanggraph, color: "#7fc8ff" },
      { name: "LangChain", icon: SiLangchain, color: "#3ccf9b" },
      { name: "MCP", icon: SiModelcontextprotocol, color: "#f0b35b" },
    ],
  },
  {
    key: "engineering",
    label: "Engineering & Retrieval",
    size: 0.68,
    duration: 60,
    items: [
      { name: "Python", icon: SiPython, color: "#5a9fd4" },
      { name: "FastAPI", icon: SiFastapi, color: "#00b39b" },
      { name: "RAG", icon: TbDatabaseSearch, color: "#7ff3ff" },
      { name: "Docker", icon: SiDocker, color: "#2f8cff" },
      { name: "Git", icon: SiGit, color: "#f1502f" },
      { name: "AWS", icon: TbBrandAws, color: "#ff9900" },
    ],
  },
  {
    key: "evaluation",
    label: "Evaluation & Reliability",
    size: 0.96,
    duration: 85,
    items: [
      { name: "LLM-as-Judge", icon: TbGavel, color: "#e98cff" },
      { name: "RAGAS", icon: TbChartDots3, color: "#f5c542" },
      { name: "DeepEval", icon: TbTestPipe, color: "#8bc34a" },
      { name: "Rubric Design", icon: TbListCheck, color: "#7fd1c7" },
      { name: "pass@k", icon: TbTargetArrow, color: "#ff6a3d" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#4b9dff" },
    ],
  },
];

// Lines streamed by the hero console: an illustrative request through Warden (the bar says
// "example"). Only the seceval line carries real numbers, from Warden's security suite.
export const TRACE = [
  { kind: "user", text: "user: alice@tenant-b · \"what changed in PTO policy?\"" },
  { kind: "plan", text: "flow → authorize · retrieve · recheck · answer · audit" },
  { kind: "tool", text: "qdrant.search(k=5, filter=acl(alice))" },
  { kind: "ok", text: "  ↳ tenant-b docs only · 0 out-of-scope hits" },
  { kind: "tool", text: "registry.recheck(hits) · cache.scope(alice)" },
  { kind: "ok", text: "  ↳ answer cited · audit entry HMAC-chained" },
  { kind: "eval", text: "seceval: leaks 0/2,835 · recall@5 100% · bugs 7/7" },
  { kind: "done", text: "CI security gate PASSED" },
];
