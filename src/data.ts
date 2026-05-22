import { ServiceDetail, BlogItem, DownloadableResource } from "./types";

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "compensation",
    title: "Compensation Consulting",
    shortDescription: "Formulate market-competitive, legally compliant, and strategically aligned structural salary pay programs.",
    longDescription: "Attract and retain elite talent with intentional compensation architecture. We develop customized salary grade systems, incentive bonus strategies, and pay equity evaluations that support your recruitment standards.",
    bullets: [
      "Custom salary structures & job grading scales",
      "Executive compensation & board-level advising",
      "Comprehensive market pricing & pricing benchmarks",
      "Multistate Pay Transparency law compliance audits",
      "Incentive & sales compensation plan formulation"
    ],
    iconName: "DollarSign",
    callToAction: "Benchmark Your Salaries"
  },
  {
    id: "hr-consulting",
    title: "Strategic HR Advisory",
    shortDescription: "Modernize your employment guidelines, protect operational focus, and secure legislative compliance.",
    longDescription: "Insulate your company from operational risk. Our expert advisors optimize modern workplace protocols, resolve high-stakes employee disputes, and audit internal frameworks to match current state and federal regulations.",
    bullets: [
      "Employee handbook writing & annual updates",
      "Post-COVID remote & flexible work policy structures",
      "Department of Labor (DOL) & FLSA compliance audits",
      "Equal Employment Opportunity (EEO) & Affirmative Action plans",
      "Third-party workspace investigation services"
    ],
    iconName: "ShieldAlert",
    callToAction: "Audit HR Compliance"
  },
  {
    id: "talent-development",
    title: "Organizational & Leadership Development",
    shortDescription: "Empower leadership pipelines, establish operational core values, and prevent burnout.",
    longDescription: "Unshackle operational productivity through elite professional progress. We structure custom management curriculums, employee engagement surveys, and custom-tailored executive mentoring frameworks.",
    bullets: [
      "Custom executive development programs",
      "CliftonStrengths & psychometric leadership training",
      "Modernized performance appraisal architecture",
      "Employee feedback, engagement & culture surveys",
      "Strategic talent succession mapping calendars"
    ],
    iconName: "TrendingUp",
    callToAction: "Build Elite Pipelines"
  },
  {
    id: "career-transition",
    title: "Career Transition & Outplacement",
    shortDescription: "Sustain your employer brand and support departing personnel during corporate adjustments.",
    longDescription: "Transform sensitive corporate resizing events into respectful, brand-enhancing career growth journeys. We provide compassionate expert counseling, resume editing, and job placement assistance.",
    bullets: [
      "Compassionate resume formulation and optimizing",
      "One-on-one expert outplacement advisory support",
      "Interview skills prep & real-time focus feedback",
      "Employer reputation safeguard counseling",
      "Severance review consult advisory setups"
    ],
    iconName: "HeartHandshake",
    callToAction: "Secure Career Support"
  }
];

export const BLOGS_DATA: BlogItem[] = [
  {
    id: "transparency-trends",
    title: "The Pay Transparency Revolution: A Operational Guide for HR Teams",
    excerpt: "With over 12 states now mandating salary range placement in job boards, discover how to map structural pay bands without causing internal compression issues.",
    date: "May 15, 2026",
    author: "Senior consultant, JER HR Group",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    category: "Compensation"
  },
  {
    id: "flsa-classification",
    title: "Avoid Costly FLSA Overtime Gaps: Common Exemption Red Flags",
    excerpt: "Mistakes in job classifications are the #1 source of federal class-action litigation. Ensure your supervisors understand modern primary duty metrics.",
    date: "April 28, 2026",
    author: "Compliance Director, JER HR Group",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    category: "HR Compliance"
  },
  {
    id: "leadership-growth",
    title: "Ditching Unproductive Reviews: The Rise of Real-Time Feedback Teams",
    excerpt: "Annual performance check-ins are losing efficacy. Learn how standard continuous feedback models elevate team accountability by 41%.",
    date: "March 11, 2026",
    author: "OD Specialist, JER HR Group",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    category: "Talent Development"
  }
];

export const DOWNLOADABLE_RESOURCES: DownloadableResource[] = [
  {
    id: "comp-framework-wp",
    title: "Premium Salary Grading Whitepaper",
    subtitle: "A modern structural handbook detailing how to formulate, test, and apply elegant 10-grade compensation scales.",
    category: "Whitepapers"
  },
  {
    id: "hr-audit-checklist",
    title: "The Ultimate 62-Point HR Audit Checklist",
    subtitle: "Keep your legal focus clear. Avoid costly state Department of Labor payroll and remote worker taxation compliance penalties.",
    category: "Audit Manuals"
  },
  {
    id: "leadership-guide",
    title: "Executive Transition Strategy Framework",
    subtitle: "A high-impact toolkit designed for mid-market CEOs looking to establish resilient succession pipelines without chaos.",
    category: "Playbooks"
  }
];
