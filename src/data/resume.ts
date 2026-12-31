// Public site copy. Experience bullets are taken from the approved LinkedIn profile
// (repo-resume-linkedin/linkedin_profile.md), which already respects the disclosure
// limits in that repo's decisions.md. The site's framing (focus, intro)
// is deliberately broader than LinkedIn's: agentic AI in general. Every claim still
// traces to a master bullet or a pinned repo. Do not paste master_resume.md bullets
// here without checking those limits first.

export const profile = {
  name: 'Magnus Lanoil',
  headline: 'Machine Learning/AI Engineer',
  focus: 'Agentic AI', // short tag for the resume header
  hook: 'Building agentic AI applications that solve real operational bottlenecks',
  location: 'Edmonton, Alberta, Canada',
  // Meta description (home). The resume page has no Summary section (owner, 2026-12-10).
  intro:
    'Machine Learning Engineer focused on agentic AI: building agent systems, testing how they hold up under load and failure, and benchmarking the LLMs behind them on on-premises hardware.',
  email: 'maxlanoil4000@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/m-lanoil' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/magnus-lanoil' },
  ],
};

// Resume Skills (owner-chosen 2026-12-01; five groups since 2026-12-30): keywords drawn from the bullets and
// project shown on /resume, so each skill is backed on the page.
export const resumeSkills: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'SQL'] },
  { label: 'LLMs & Agents', items: ['Multi-Agent Systems', 'MCP', 'Claude Code', 'LangChain', 'vLLM', 'Quantization', 'NLP'] },
  { label: 'ML & Data', items: ['PyTorch', 'scikit-learn', 'ONNX', 'Computer Vision', 'Data Engineering'] },
  { label: 'Testing & Evaluation', items: ['Agent Evaluation', 'Load Testing', 'Fault Injection', 'k6'] },
  { label: 'Cloud & CI', items: ['AWS', 'GitHub Actions'] },
];

// Projects section of /resume (master Proj-1 and Proj-2; owner-approved 2026-12-30).
export const resumeProjects = [
  { name: 'claude-agents-harness', url: 'https://github.com/m-lanoil/claude-agents-harness', dates: 'March 2026 – November 2026', bullets: [
    'Built a Claude Code multi-agent harness with Python, FastMCP servers and an Agent SDK coordinator that routes each task to one of five specialist agents and waits for human approval before the agent starts work.',
    'Wrote offline pytest suites for the coordinator and MCP servers and ran them in GitHub Actions CI on every push, catching defects in the agent workflow without live model calls.',
  ] },
  { name: 'agent-harness-evals', url: 'https://github.com/m-lanoil/agent-harness-evals', dates: 'December 2026', bullets: [
    'Built an evaluation pipeline in Python and SQLite that checks traces of real agent work against the agents\' operating rules, leading to two unhelpful rules being retired after human review.',
  ] },
];

export type Role = {
  title: string;
  org: string;
  dates: string;
  location: string;
  // onResume: included on the one-page /resume (2–4 per role, most recent role highest).
  bullets: { label?: string; text: string; onResume?: boolean }[];
};

export const experience: Role[] = [
  {
    title: 'Machine Learning Engineer',
    org: 'M2M Tech',
    dates: 'May 2026 – December 2026',
    location: 'Greater Vancouver, BC · Remote',
    bullets: [
      { label: 'Agent Evaluation & Load Testing', onResume: true, text: 'Built an automated evaluation and load-testing suite for a live cloud-lab agent using k6, fault injection, golden test cases and adversarial evals, verifying that failures under load returned explicit errors or timeouts, not hallucinations.' },
      { label: 'On-Prem LLM Inference', onResume: true, text: 'Owned a proof of concept benchmarking a 70B LLM on one RTX PRO 6000 Blackwell GPU with vLLM and FP8 quantization for a multi-user on-premises voice agent, achieving 19 tok/s per user (1.9× the 10 tok/s target).' },
      { label: 'Edge Computer Vision', onResume: true, text: 'Trained a ResNet18 classifier in PyTorch on AWS with 2,000+ site images and exported it to ONNX as the Jetson maritime PPE classification prototype, improving precision by 20 points and recall by 15 points over the baseline.' },
      { label: 'Pre-Sales & Technical Demos', onResume: true, text: 'Co-led a 45-minute technical demo of an internal healthcare triage app, walking a prospective client through 10+ technical criteria and architecture feasibility questions to secure a proof-of-concept request.' },
    ],
  },
  {
    title: 'Machine Learning Engineer Intern',
    org: 'M2M Tech',
    dates: 'September 2024 – May 2026',
    location: 'Greater Vancouver, BC · Remote',
    bullets: [
      { label: 'Data Engineering & Analytics', onResume: true, text: 'Technical project lead on a real estate analytics project, unifying ~100K rows of multi-source SQL data and building a scikit-learn sale price model (R² = 0.85).' },
      { label: 'LLM & NLP Systems', onResume: true, text: 'Built an LLM social listening system and evaluated LLM named entity recognition with LangChain for 2 clients (maritime, government), benchmarking 3+ LLMs and extracting 5+ entity types at 0.8+ F1 to replace manual review.' },
    ],
  },
  {
    title: 'Research Assistant',
    org: 'University of Alberta',
    dates: 'July 2023 – April 2024',
    location: 'Edmonton, AB',
    bullets: [
      { onResume: true, text: 'Extracted entity relationships from 9 land-reclamation research reports with NLP and knowledge-graph methods, mapping environmental recovery dependencies as Python network graphs.' },
    ],
  },
];

export const education = [
  { degree: 'Bachelor of Arts — Mathematics, Minor in Economics', school: 'University of Alberta', dates: 'September 2021 – June 2026' },
];

export const certifications = ['Microsoft Certified: Azure AI Fundamentals'];
