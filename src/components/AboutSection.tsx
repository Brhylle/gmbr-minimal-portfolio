import { motion } from "motion/react";

const COURSEWORK = [
  "Discrete Structures",
  "Algorithms & Complexities",
  "Data Structures I & II",
  "Operating Systems",
  "Software Engineering I & II",
  "Robotics I",
  "Automata Theory & Formal Languages",
];

const SKILL_GROUPS = [
  {
    category: "Web & Software",
    items: [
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
      "JSON / YAML",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Jupyter",
      "Roboflow",
      "Anaconda",
      "Pillow",
      "YOLOv8–YOLOv10",
    ],
  },
  {
    category: "Productivity & Ops",
    items: [
      "Microsoft 365",
      "Google Workspace",
      "LibreOffice",
      "Outlook",
      "Notion",
      "Trello",
      "Jira",
      "Slack",
      "Rippling",
      "Wise",
      "PayPal",
      "Asana",
    ],
  },
  {
    category: "Automation & Media",
    items: [
      "Zapier",
      "Canva",
      "Adobe Photoshop",
      "PowerPoint",
      "Sony Vegas Pro",
      "CapCut",
      "Filmora",
    ],
  },
];

const CERTIFICATIONS = [
  {
    issuer: "Base",
    title: "Base Community Townhall Certificate",
    detail:
      "Participated in blockchain-focused discussions covering transparency, accountability, and public ledger systems in the digital space.",
  },
  {
    issuer: "DICT",
    title: "Hardening SQL: Cybersecurity Strategies for Safer Databases",
    detail:
      "Completed training focused on SQL injection mitigation and database cybersecurity best practices.",
  },
  {
    issuer: "NVIDIA",
    title: "Hardening SQL: Cybersecurity Strategies for Safer Databases",
    detail:
      "Emphasized staying updated on Machine Learning, Automotive Vehicles, and Embedded Systems (Internet of Things).",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative border-t border-border/60 py-28 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-suit">
            01 / Profile &amp; Credentials
          </span>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
            Background &amp; capabilities
          </h2>
        </motion.div>

        {/* Top row: Summary + Education + subtle editorial portrait detail crop */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Summary & Education */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-10 lg:col-span-7"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
                Summary
              </span>
              <p className="mt-4 text-base leading-relaxed text-foreground/90 sm:text-lg sm:leading-relaxed font-light">
                Detail-oriented and adaptable professional with experience in AI
                data narration, customer service operations, technical
                troubleshooting, workflow coordination, and team leadership.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Proven ability to manage high-volume workflows while maintaining
                strong quality metrics and operational efficiency—skilled in
                communication, organization, task prioritization, documentation,
                and modern remote engineering &amp; support tooling.
              </p>
            </div>

            {/* Education block */}
            <div className="border-t border-border/60 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-suit">
                  Education
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Sep 2021 — Jun 2025
                </span>
              </div>
              <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground">
                Pamantasan ng Lungsod ng Pasig
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Pasig, Philippines · Relevant Coursework
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {COURSEWORK.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-border/70 bg-surface/50 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Editorial macro detail crop of the portrait (cuff & watch craft detail) */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-border/70 bg-surface/40">
              <img
                // sadasd
                src="plp - Copy.jpeg"
                alt="Editorial detail — steel-blue tailoring and brass watch"
                loading="lazy"
                className="h-full w-full object-cover object-[48%_64%] scale-[1.22] opacity-80 saturate-[0.88] transition-transform duration-700 hover:scale-[1.26]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center justify-between border-t border-foreground/10 pt-4 font-mono text-[11px]">
                  <span className="text-foreground/85">Craft &amp; Precision</span>
                  <span className="text-brass">93.34% QA · 95+ Lighthouse</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Skills: 4 crisp hairline columns */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-border/60 pt-14"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
            Key Skills
          </span>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="text-sm font-medium text-suit-light">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border/60 bg-surface/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-suit/40 hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications: Minimal 2-column ledger */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-border/60 pt-14"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
            Certifications
          </span>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-border/70 bg-surface/35 p-6 transition-colors hover:border-suit/40"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  {cert.issuer}
                </span>
                <h3 className="mt-2 text-base font-medium text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cert.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
