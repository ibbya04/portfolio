// Edit this single file to personalize your portfolio and resume!

export const profile = {
  brand: 'ibraheem.dev',
  name: 'Ibraheem',
  role: 'Software & Cloud Engineer',
  location: 'Your City, Country',
  summary:
    "I'm a first-class Computer Science graduate and AI-native software developer working with Java and Python, focused on building agentic coding workflows and custom harnesses to ship clean, safe, and maintainable code.",
  summaryContinuation: {
    prefix: " I'm currently working on revamping ",
    linkLabel: 'FootyPlanner to a v2',
    linkHref: 'https://github.com/ibbya04/footyplannerv2',
    suffix: '.',
  },
  links: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/ibbya04' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ibraheem-ali-0347a2245/' },
    { id: 'email', label: 'Email', href: 'mailto:ibraheem.m.a04@gmail.com' },
  ],
  experience: [
    {
      role: 'Graduate Software Engineer',
      company: 'PortSwigger',
      period: 'Sept 2026 — Nov 2026',
      highlights: [
        'Automated technical support triage by building an AI workflow (using orchestrated Claude skills) triggered by incoming Jira tickets, cutting down manual bug investigation and freeing up developer time.',
        'Improved the long-term maintainability of a production Java (Spring Boot) codebase by reorganising tightly coupled code into standalone modules (Onion Architecture) through writing automated quality checks (ArchUnit rules) to prevent future regressions.',
      ],
    },
    {
      role: 'Intern Security Engineer',
      company: 'Cytix',
      period: 'July 2025 — Jan 2026',
      highlights: [
        'Developed and maintained an open-source benchmarking framework with 100+ CWE test cases across Python, PHP, Java, and JavaScript (mapped to the OWASP Top 10) to evaluate web application security tools.',
        'Containerised and orchestrated a 100+ container testing environment with Docker, evaluating DAST and SAST tools including ZAP, nuclei, Semgrep, and Burp Suite.',
      ],
    },
  ],
  projects: [
    {
      name: 'AWS Cloud Resume & Portfolio',
      description:
        'Serverless portfolio hosted on S3 + CloudFront with a DynamoDB-backed visitor counter API (Lambda + API Gateway), provisioned with Terraform and deployed via GitHub Actions.',
      image: '/projects/portfolio.png',
      imageAlt: 'AWS Cloud Resume & Portfolio homepage screenshot',
      repo: 'https://github.com/ibbya04/portfolio',
      blog: 'https://github.com/ibbya04/portfolio/blob/main/docs/blog-post.md',
      demo: 'https://ibraheemali.dev/',
    },
    {
      name: 'FootyPlanner',
      description:
        'European football travel planner on Cloudflare Workers (Hono, D1, R2) and React. Discover matches on an interactive map, build itineraries with clash alerts, share trips, and sync .ics calendar feeds.',
      image: '/projects/footyplanner.png',
      imageAlt: 'FootyPlanner live web application screenshot',
      repo: 'https://github.com/ibbya04/footyplanner',
      blog: 'https://github.com/ibbya04/footyplanner/blob/main/docs/how-footyplanner-runs.md',
      demo: 'https://footyplanner.co.uk',
    },
  ],
};
