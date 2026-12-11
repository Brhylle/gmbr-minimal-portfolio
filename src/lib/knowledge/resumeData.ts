/**
 * Safe Grounded Resume Knowledge Base for "Jhei"
 * Extracted directly from Jheizon Brhylle P. Dela Cruz's official resume.
 */

export interface ResumeKnowledge {
  name: string;
  preferredName: string;
  location: string;
  professionalSummary: string;
  resumeFile: {
    url: string;
    fileName: string;
  };
  contact: {
    email: string;
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  education: {
    institution: string;
    period: string;
    coursework: string[];
  };
  workExperience: Array<{
    title: string;
    company: string;
    location?: string;
    period: string;
    highlights: string[];
  }>;
  projects: Array<{
    title: string;
    subtitle: string;
    roles?: string[];
    description: string;
    highlights: string[];
    technologies: string[];
  }>;
  technicalSkills: {
    administrativeAndProductivity: string[];
    programming: string[];
    machineLearning: string[];
    workflowAutomationAndMultimedia: string[];
  };
  certifications: Array<{
    name: string;
    description: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
}

export const RESUME_KNOWLEDGE: ResumeKnowledge = {
  name: "Jheizon Brhylle P. Dela Cruz",
  preferredName: "Jhei / Brhylle",
  location: "Pasig, Philippines",
  professionalSummary:
    "Detail-oriented and adaptable professional with experience in AI data narration, customer service operations, technical troubleshooting, workflow coordination, and team leadership. Proven ability to manage high-volume workflows while maintaining strong quality metrics and operational efficiency.",
  resumeFile: {
    url: "/projects/Dela_Cruz_Jheizon_Brhylle_Resume.pdf",
    fileName: "Dela_Cruz_Jheizon_Brhylle_Resume.pdf",
  },
  contact: {
    email: "emperador.jheizonbrhylle@gmail.com",
    github: "https://github.com/Brhylle",
    linkedin: "https://linkedin.com/in/delacruzjheizonbrhylle",
    portfolio: "https://gmbr-dev-pf.vercel.app",
  },
  education: {
    institution: "Pamantasan ng Lungsod ng Pasig",
    period: "September 2021 – June 2025",
    coursework: [
      "Discrete Structures",
      "Algorithms & Complexities",
      "Data Structures I & II",
      "Operating Systems",
      "Software Engineering I & II",
      "Robotics I",
      "Automata Theory and Formal Languages",
    ],
  },
  workExperience: [
    {
      title: "AI Data Narrator",
      company: "Physical Intelligence",
      location: "San Francisco, CA (Remote)",
      period: "September 2026 – Present",
      highlights: [
        "Annotate and narrate multi-viewpoint robotic teleoperation datasets to train Vision-Language-Action (VLA) models using frame-accurate temporal segmentation (mm:ss:ms).",
        "Implemented a 15-minute micro-pacing and forecasting workflow that boosted hourly output by ~60%—scaling from 28–33 to 46–52 markers/hr (surpassing the 40/hr target) while maintaining top-tier (93.34%) QA and attendance benchmarks.",
      ],
    },
    {
      title: "Customer Service Representative",
      company: "IntouchCX",
      period: "February 2026 – September 2026",
      highlights: [
        "Handled over 2,100 customer interactions with a 94% first-call resolution rate, 4.75 CSAT, and 4.7 ease-of-handling rating.",
        "Troubleshot and resolved 23 of 25 peer network issues (92% success rate).",
      ],
    },
    {
      title: "Customer Service Advisor",
      company: "Concentrix CVG",
      period: "July 2024 – February 2026",
      highlights: [
        "Handled 5,067 inbound calls across domestic and international voice and non-voice support on a travel account, achieving 91.17% Q6 CSAT.",
        "Upscaled twice across 3 different Lines of Business (LOBs).",
      ],
    },
    {
      title: "Associate Project Lead",
      company: "RTU Boni Campus — MISO",
      period: "March 2025 – May 2025",
      highlights: [
        "Created and deployed a queuing system on an accelerated schedule using JIRA delegation and Eisenhower Matrix prioritization.",
      ],
    },
  ],
  projects: [
    {
      title: "gmbr.dev: Personal Web Portfolio",
      subtitle: "High-Performance Minimal Web Portfolio",
      description:
        "Personal portfolio engineered with Astro, React, Tailwind CSS, and Framer Motion with strong Core Web Vitals.",
      highlights: [
        "Achieved 95/100 Performance, 95/100 Accessibility, and 100/100 in Best Practices and SEO.",
        "Delivered 1.7s First Contentful Paint (FCP), 1.7s Speed Index, 0ms Total Blocking Time (TBT), and 0 Cumulative Layout Shift (CLS).",
      ],
      technologies: ["Astro", "React", "TailwindCSS", "Framer Motion", "Vercel"],
    },
    {
      title: "Aquagrade: A Fish-Grading Freshness System",
      subtitle: "Machine Learning & Computer Vision System",
      roles: [
        "Junior Software Engineer",
        "Machine Learning Engineer",
        "Data Governance Officer",
      ],
      description:
        "An AI-powered fish freshness grading system leveraging computer vision and machine learning.",
      highlights: [
        "Contributed to training and optimizing a computer vision model achieving 90% mAP50 accuracy.",
        "Led a 3-member team using structured prioritization methods, reducing projected development time from 9 months to 3 months.",
      ],
      technologies: [
        "Roboflow",
        "PyTorch",
        "TensorFlow",
        "YOLOv8-YOLOv10",
        "Python",
        "Pillow",
        "Jupyter",
      ],
    },
    {
      title: "ChuuPurple: Collaborative Components Portfolio",
      subtitle: "Frontend UI/UX Component Showcase",
      description:
        "A single-page collaborative component showcase crafted around monochromatic color theory and smooth animations.",
      highlights: [
        "Crafted custom monochromatic palettes rooted in Color Theory with GSAP motion.",
      ],
      technologies: ["VueJS", "Node.js", "GSAP", "TailwindCSS"],
    },
    {
      title: "BitGyeol (빛결)",
      subtitle: "Automated Smart Home IoT System",
      description:
        "An automated smart home system using motorized, light-aware hardware and custom circuit schematics.",
      highlights: [
        "Built motorized light-aware automation with Arduino, C++, and custom circuit design.",
      ],
      technologies: ["Arduino", "C++", "IoT", "Robotics"],
    },
  ],
  technicalSkills: {
    administrativeAndProductivity: [
      "Microsoft 365",
      "Google Workspace",
      "LibreOffice",
      "Outlook",
      "Notion",
      "Trello",
      "Jira",
    ],
    programming: [
      "HTML",
      "CSS",
      "JavaScript",
      "ReactJS",
      "VueJS",
      "Next.js",
      "TailwindCSS",
      "Laravel",
      "PHP",
      "Node.js",
      "Python",
      "Java",
      "Arduino",
      "C++",
      "Vercel",
      "JSON",
      "YAML",
    ],
    machineLearning: [
      "PyTorch",
      "TensorFlow",
      "Jupyter",
      "Roboflow",
      "Anaconda",
      "Pillow",
      "YOLOv8-YOLOv10",
    ],
    workflowAutomationAndMultimedia: [
      "Zapier",
      "Google App Script",
      "Canva",
      "Adobe Photoshop",
      "PowerPoint",
      "Sony Vegas Pro",
      "CapCut",
      "Filmora",
    ],
  },
  certifications: [
    {
      name: "Base Community Townhall Certificate",
      description:
        "Participated in blockchain-focused discussions covering transparency, accountability, and public ledger systems in the digital space.",
    },
    {
      name: "DICT Hardening SQL: Cybersecurity Strategies for Safer Databases",
      description:
        "Completed training focused on SQL injection mitigation and database cybersecurity best practices.",
    },
  ],
  faq: [
    {
      question: "Where are you based?",
      answer: "I am based in Pasig, Philippines.",
    },
    {
      question: "What is your current role?",
      answer:
        "I work as an AI Data Narrator at Physical Intelligence (San Francisco, CA — Remote), annotating and narrating multi-viewpoint robotic teleoperation datasets for Vision-Language-Action (VLA) models with 93.34% QA accuracy.",
    },
    {
      question: "Where did you study?",
      answer:
        "I graduated from Pamantasan ng Lungsod ng Pasig (September 2021 – June 2025), covering Discrete Structures, Algorithms & Complexities, Data Structures I & II, Operating Systems, Software Engineering I & II, Robotics I, and Automata Theory.",
    },
    {
      question: "How can I contact you?",
      answer:
        "You can email me at emperador.jheizonbrhylle@gmail.com, or connect via LinkedIn (linkedin.com/in/delacruzjheizonbrhylle) or GitHub (github.com/Brhylle).",
    },
    {
      question: "Can I download your resume?",
      answer:
        "Yes! You can view or download Jheizon's official resume here: [Download Resume (PDF)](/projects/Dela_Cruz_Jheizon_Brhylle_Resume.pdf)",
    },
  ],
};

export function getGroundedResumeContext(): string {
  const {
    name,
    preferredName,
    location,
    professionalSummary,
    resumeFile,
    contact,
    education,
    workExperience,
    projects,
    technicalSkills,
    certifications,
    faq,
  } = RESUME_KNOWLEDGE;

  return `
NAME: ${name} (Goes by ${preferredName})
LOCATION: ${location}
SUMMARY: ${professionalSummary}

OFFICIAL RESUME ATTACHMENT:
- File Name: ${resumeFile.fileName}
- Download Link: [Download Resume (PDF)](${resumeFile.url})

CONTACT & LINKS:
- Email: ${contact.email}
${contact.github ? `- GitHub: ${contact.github}\n` : ""}${contact.linkedin ? `- LinkedIn: ${contact.linkedin}\n` : ""}${contact.portfolio ? `- Portfolio: ${contact.portfolio}\n` : ""}
EDUCATION:
- Institution: ${education.institution} (${education.period})
- Coursework: ${education.coursework.join(", ")}

WORK EXPERIENCE:
${workExperience
  .map(
    (exp) => `
### ${exp.title} at ${exp.company}${exp.location ? ` (${exp.location})` : ""} (${exp.period})
${exp.highlights.map((h) => `- ${h}`).join("\n")}`
  )
  .join("\n")}

PROJECTS:
${projects
  .map(
    (p) => `
### ${p.title} (${p.subtitle})
${p.roles ? `- Roles: ${p.roles.join(", ")}\n` : ""}- Overview: ${p.description}
${p.highlights.map((h) => `- ${h}`).join("\n")}
- Tech Stack: ${p.technologies.join(", ")}`
  )
  .join("\n")}

TECHNICAL SKILLS:
- Administrative & Productivity: ${technicalSkills.administrativeAndProductivity.join(", ")}
- Web & Software: ${technicalSkills.programming.join(", ")}
- Machine Learning: ${technicalSkills.machineLearning.join(", ")}
- Workflow Automation & Multimedia: ${technicalSkills.workflowAutomationAndMultimedia.join(", ")}

CERTIFICATIONS:
${certifications.map((c) => `- ${c.name}: ${c.description}`).join("\n")}

FREQUENTLY ASKED QUESTIONS:
${faq.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join("\n\n")}
`.trim();
}
