// Public site copy. Experience bullets are taken from the approved LinkedIn profile
// (repo-resume-linkedin/linkedin_profile.md), which already respects the disclosure
// limits in that repo's decisions.md. The site's framing (focus, intro, focus areas)
// is deliberately broader than LinkedIn's: agentic AI in general. Every claim still
// traces to a master bullet or a pinned repo. Do not paste master_resume.md bullets
// here without checking those limits first.

export const profile = {
  name: 'Magnus Lanoil',
  headline: 'Machine Learning Engineer',
  focus: 'Agentic AI', // short tag for the resume header
  hook: 'Building agentic AI applications that solve real operational bottlenecks',
  location: 'Edmonton, Alberta, Canada',
  intro:
    'Machine Learning Engineer focused on agentic AI: building agent systems, testing how they hold up under load and failure, and benchmarking the LLMs behind them on on-premises and edge hardware.',
  email: 'maxlanoil4000@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/m-lanoil' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/magnus-lanoil' },
  ],
};

export const focusAreas = [
  {
    title: 'Building Agentic Systems',
    body: 'Contributed Python components to a team-designed agentic workflow that turns traffic forecasts into operator recommendations, and built a multi-agent harness where an orchestrator routes tasks to worker agents backed by MCP servers.',
  },
  {
    title: 'Agent & LLM Evaluation',
    body: 'Stress-tested a live agent with k6 load, fault injection, golden datasets, and adversarial evals to check whether failures returned errors instead of made-up answers.',
  },
  {
    title: 'Serving Models for Agents',
    body: 'Benchmarked a 70B LLM on a single GPU for an on-premises voice agent with vLLM and FP8 quantization, and built TensorRT-LLM from source on NVIDIA Jetson edge hardware.',
  },
  {
    title: 'Edge AI & Computer Vision',
    body: 'Trained and exported lightweight vision models (PyTorch, ONNX) as the prototype for a Jetson-based edge compliance system.',
  },
  {
    title: 'Technical Leadership',
    body: 'Served as technical lead across enterprise sales cycles, answered feasibility questions with buyers, and turned market research into a roadmap for a new AI-agent product.',
  },
];

// Pinned skills under the focus cards, ordered to follow them. Each traces to a
// master_resume.md Skills Bank entry (owner-approved 2026-11-29).
export const stack = [
  'Agentic AI Development', 'MCP', 'Python',
  'Agent Evaluation', 'LLM Evaluation', 'Load Testing', 'Fault Injection', 'k6',
  'LLM Inference', 'vLLM', 'TensorRT-LLM',
  'Edge AI', 'NVIDIA Jetson', 'PyTorch',
];

// Resume Skills line: the pinned skills plus those the resume's intern bullet uses.
export const resumeSkills = [...stack, 'SQL', 'scikit-learn'];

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
    dates: 'May 2026 – Present',
    location: 'Greater Vancouver, BC · Remote',
    bullets: [
      { label: 'Edge AI & Computer Vision', onResume: true, text: 'Trained a ResNet18 classifier from scratch in PyTorch on AWS (2,000+ site images) and exported it to ONNX as the Jetson maritime PPE prototype: 90%+ precision, 85%+ recall.' },
      { label: 'On-Prem LLM Inference', onResume: true, text: 'Owned a proof of concept benchmarking a 70B LLM on one RTX PRO 6000 Blackwell with vLLM (FP8) for a 3-user on-premises voice agent, meeting the 10 tok/s-per-user target at ~19 tok/s (1.9× margin).' },
      { label: 'Agent Evaluation & Load Testing', onResume: true, text: 'Built the eval and load-testing suite for a live cloud-lab agent (k6, 23 golden cases, 7-question eval pack, 4 fault scripts); across 8 fault runs, failures returned errors or timeouts, not made-up answers.' },
      { label: 'Market Research & Roadmapping', text: 'Ran market research for a new AI-agent data-center digital twin product (40+ sources, 59 user reviews, 8 vendors), producing a decision record separating findings from assumptions and a two-stage roadmap from demo to MVP.' },
      { label: 'Pre-Sales & Technical Demos', onResume: true, text: 'Delivered a 45-minute technical demo of an internal healthcare triage app as one of 4 presenters, walking a prospective client through 10+ technical criteria and feasibility questions, after which the client requested a proof of concept.' },
    ],
  },
  {
    title: 'Machine Learning Engineer Intern',
    org: 'M2M Tech',
    dates: 'September 2024 – May 2026',
    location: 'Greater Vancouver, BC · Remote',
    bullets: [
      { label: 'Data Engineering & Analytics', onResume: true, text: 'Technical project lead on a real estate analytics project: unified ~100K rows of multi-source SQL data and built the scikit-learn sale price model (R² ~0.85) plus sale-probability and time-on-market models.' },
      { label: 'LLM & NLP Systems', onResume: true, text: 'Helped build and evaluate LLM named entity recognition and social listening systems for 2 clients (maritime, government), benchmarking 3+ LLMs and extracting 5+ entity types at 0.8+ F1 to replace manual review.' },
      { label: 'Digital Twins & Robotics APIs', text: 'Built REST APIs controlling repair-robot movement in an NVIDIA Omniverse factory digital twin.' },
      { label: 'Forecasting & Mathematical Modeling', text: 'Modeled wave-energy interactions with buoy-mounted wave energy converters (WECs) and built scikit-learn time-series models predicting emissions from paired process and emissions data.' },
      { label: 'Customer Segmentation', text: 'Built customer segmentation models (3+ segments) to target clothing sales.' },
    ],
  },
  {
    title: 'Research Assistant',
    org: 'University of Alberta',
    dates: 'July 2023 – April 2024',
    location: 'Edmonton, AB',
    bullets: [
      { onResume: true, text: 'Extracted subject–predicate–object relationships from 9 land-reclamation research reports using entity and relation extraction and knowledge-graph methods, visualized as Python network graphs.' },
    ],
  },
];

export const education = [
  { degree: 'Bachelor of Arts — Mathematics, Minor in Economics', school: 'University of Alberta', dates: 'September 2021 – June 2026' },
];

export const certifications = ['Microsoft Certified: Azure AI Fundamentals'];
