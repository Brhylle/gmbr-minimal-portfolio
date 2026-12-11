import { motion } from "motion/react";

const EXPERIENCES = [
  {
    title: "AI Data Narrator",
    company: "Physical Intelligence · San Francisco, CA",
    period: "Sep 2026 — Present",
    current: true,
    highlights: [
      "Annotate and narrate multi-viewpoint robotic teleoperation datasets to train Vision-Language-Action (VLA) models using frame-accurate temporal segmentation (mm:ss:ms).",
      "Implemented a 15-minute micro-pacing and forecasting workflow that boosted hourly output by ~60%—scaling from 28–33 to 46–52 markers/hr (surpassing the 40/hr target) while maintaining 93.34% QA accuracy.",
    ],
    technologies: ["AI Ops", "VLA Datasets", "Temporal Annotation", "Human-in-the-Loop QA", "Robotics", "Rippling"],
  },
  {
    title: "Customer Service Representative",
    company: "IntouchCX · Manila, PH",
    period: "Feb 2026 — Sep 2026",
    current: false,
    highlights: [
      "Handled 2,100+ customer interactions with a 94% first-call resolution rate, 4.75 CSAT, and 4.7 ease-of-handling rating.",
      "Troubleshot and resolved 23 of 25 peer network issues (92% success rate), maintaining uninterrupted connectivity for colleagues.",
    ],
    technologies: ["Technical Troubleshooting", "Client Operations", "Scheduling", "Slack"],
  },
  {
    title: "Customer Service Advisor",
    company: "Concentrix CVG · Manila, PH",
    period: "Jul 2025 — Feb 2026",
    current: false,
    highlights: [
      "Managed 5,067 domestic and international voice and non-voice inquiries on a high-volume travel account, achieving 91.17% Q6 CSAT.",
      "Upscaled twice across 3 distinct Lines of Business (LOBs) through consistent resolution quality and adaptability.",
    ],
    technologies: ["Voice & Non-Voice", "Enterprise Support", "Problem Solving"],
  },
  {
    title: "Associate Project Lead",
    company: "RTU Boni Campus · Manila, PH",
    period: "Mar 2025 — May 2025",
    current: false,
    highlights: [
      "Delivered and deployed an institutional queuing system on an accelerated schedule using JIRA delegation and Eisenhower Matrix prioritization.",
    ],
    technologies: ["JIRA", "Trello", "Agile", "Eisenhower Matrix"],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-border/60 py-28 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-suit">
              02 / Experience
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              Where I&rsquo;ve contributed
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Bridging AI operations, software delivery, and high-empathy client
            support—both remotely and in-person.
          </p>
        </motion.div>

        <div className="divide-y divide-border/60 border-t border-b border-border/60">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.title}`}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group grid grid-cols-1 gap-6 py-10 transition-colors md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  {exp.current && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-brass"
                      title="Current role"
                    />
                  )}
                  <span>{exp.period}</span>
                </div>
                <div className="mt-2 text-sm font-medium text-suit-light">
                  {exp.company}
                </div>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-suit-light sm:text-xl">
                  {exp.title}
                </h3>

                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-suit/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/80 bg-surface/60 px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-suit/30 group-hover:text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
