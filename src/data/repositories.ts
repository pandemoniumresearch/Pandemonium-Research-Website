import { RepositoryProject } from "@/lib/types";

export const repositories: RepositoryProject[] = [
  {
    id: "tellmac",
    name: "TellMac",
    description:
      "Fast, private voice commands for your Mac. Open apps, arrange windows, and change settings by speaking, all on-device.",
    repositoryUrl: "https://github.com/Pandemonium-Research/TellMac#download",
    repositoryFullName: "Pandemonium-Research/TellMac",
    liveUrl: "https://tellmac.vercel.app",
    thumbnailUrl: "/thumbnails/tellmac.png",
  },
  {
    id: "ghostcast",
    name: "ghostcast",
    description:
      "Screencasts with nobody at the keyboard. Your agent directs real terminals, editors, and web apps into a finished video.",
    repositoryUrl: "https://github.com/Pandemonium-Research/ghostcast",
    repositoryFullName: "Pandemonium-Research/ghostcast",
  },
  {
    id: "skilldex",
    name: "Skilldex",
    description:
      "Skilldex is a package manager and registry for Claude .skill packages and reusable skillsets, handling installation at the right scope, compiler-style validation, quality scoring, and AI-powered skill suggestions while integrating natively with Claude Code via MCP",
    repositoryUrl: "https://github.com/Pandemonium-Research/Skilldex",
    repositoryFullName: "Pandemonium-Research/Skilldex",
    liveUrl: "https://skilldex-web.vercel.app",
    thumbnailUrl: "/thumbnails/skilldex.png",
    npmPackage: "skilldex-cli",
  },
  {
    id: "stacked",
    name: "Stacked",
    description:
      "A collaborative task management and outreach tracking application designed for academic and professional networking",
    liveUrl: "https://stacked-cm.vercel.app",
    thumbnailUrl: "/thumbnails/stacked.png",
  },
  {
    id: "researchos",
    name: "ResearchOS",
    description:
      "A Python framework that boosts LLM performance on complex CS research tasks by supplying structured, reusable cognitive skills instead of relying on model reasoning alone.",
    repositoryUrl: "https://github.com/Pandemonium-Research/ResearchOS",
    repositoryFullName: "Pandemonium-Research/ResearchOS",
  },
  {
    id: "opendesign",
    name: "OpenDesign",
    description:
      "An open-source alternate to Claude Design that converts prompts into HTML/CSS/JS prototypes. It extracts design tokens from websites, supports multiple AI providers, and exports to HTML, PDF, and MP4 formats. Self-hostable via Docker Compose.",
    repositoryUrl: "https://github.com/Pandemonium-Research/OpenDesign",
    repositoryFullName: "Pandemonium-Research/OpenDesign",
  },
  {
    id: "javalens",
    name: "JavaLens",
    description:
      "A VS Code extension that generates a live UML class diagram for any Java file you have open, updating as you type.",
    repositoryUrl: "https://github.com/Pandemonium-Research/JavaLens",
    repositoryFullName: "Pandemonium-Research/JavaLens",
  },
  {
    id: "devmonitor",
    name: "DevMonitor",
    description:
      "DevMonitor is a real-time developer dashboard that aggregates AI research, LLM leaderboards, and tech updates into a customizable drag-and-drop interface.",
    repositoryUrl: "https://github.com/Pandemonium-Research/DevMonitor",
    repositoryFullName: "Pandemonium-Research/DevMonitor",
    liveUrl: "https://devmonitor.vercel.app",
  },
  {
    id: "craig",
    name: "CRAiG",
    description:
      "An OpenEnv-compliant reinforcement learning environment for evaluating autonomous code refactoring agents. CRAiG enables agents to iteratively apply AST-based transformations on real Python codebases, optimizing code quality metrics like cyclomatic complexity, duplication, coverage, and dead code, while ensuring correctness through continuous test validation with rollback guarantees.",
    repositoryUrl: "https://github.com/Pandemonium-Research/CRAiG",
    repositoryFullName: "Pandemonium-Research/CRAiG",
  },
  {
    id: "kosmos",
    name: "KosmOS",
    description:
      "A bootable Ubuntu server image pre-loaded with LLMs, agent frameworks, and curated tooling. Boot it, SSH in, run an agent. No setup required.",
    repositoryUrl: "https://github.com/Pandemonium-Research/KosmOS",
    repositoryFullName: "Pandemonium-Research/KosmOS",
  },
  {
    id: "hailstorm",
    name: "Hailstorm",
    description:
      "Hailstorm is a lightweight internship outreach manager that automates personalized cold emails, schedules sends across time zones, and tracks each contact through todo-like states.",
    repositoryUrl: "https://github.com/Pandemonium-Research/Hailstorm",
    repositoryFullName: "Pandemonium-Research/Hailstorm",
    liveUrl: "https://hailstorm-one.vercel.app",
  },
];
