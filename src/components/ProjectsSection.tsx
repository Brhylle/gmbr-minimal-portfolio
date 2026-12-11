import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";

function getLivePreviewUrl(url: string) {
  return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750`;
}

const FEATURED_PORTFOLIO = {
  index: "01",
  title: "gmbr.dev — Personal Web Portfolio",
  description:
    "Designed and engineered a high-performance minimal web portfolio focused on crisp typography, accessibility, and zero layout shift.",
  metrics: [
    { label: "Performance", value: "98/100" },
    { label: "Accessibility", value: "95/100" },
    { label: "Best Practices & SEO", value: "100/100" },
    { label: "FCP / TBT / CLS", value: "1.9s · 0ms · 0.01" },
  ],
  fallbackImage: "/portrait.jpg",
  tags: ["Astro", "React", "TailwindCSS", "Framer Motion", "Vercel"],
  live: "https://gmbr-minimal-portfolio.vercel.app/",
};

const PROJECTS = [
  {
    index: "02",
    title: "Fun & Interactive Valentine Greetings",
    subtitle: "Fullstack Developer",
    description:
      "An interactive Valentine's Day love story timeline and memory experience crafted with Next.js, Radix UI, Tailwind CSS, and celebratory micro-interactions.",
    image: "/projects/tmb_gmbrlogo.png",
    tags: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    github: null,
    live: "https://clayandgmhvd2026.vercel.app/",
  },
  {
    index: "03",
    title: "Aquagrade",
    subtitle: "Junior Software Engineer · MLE · Data Governance",
    description:
      "AI-powered fish-freshness grading system achieving 90% mAP50 accuracy. Led a 3-member team with structured prioritization to cut projected delivery from 9 months to 3 months.",
    image: "/projects/tmb_aquagrade.png",
    tags: ["YOLOv8–v10", "PyTorch", "TensorFlow", "Roboflow"],
    github: "https://github.com/eyronnnn/AquaGrade-AI",
    live: null,
  },
  {
    index: "04",
    title: "BitGyeol (빛결)",
    subtitle: "IoT & Embedded Robotics",
    description:
      "An automated smart home system using motorized, light-aware hardware and custom circuit schematics.",
    image: "/projects/tmb_bitgyeol.jpg",
    tags: ["Arduino", "C++", "IoT", "Robotics"],
    github: "https://github.com/Brhylle/BitGyeol",
    live: null,
  },
  {
    index: "05",
    title: "ChuuPurple",
    subtitle: "Frontend UI/UX Showcase",
    description:
      "A single-page collaborative component showcase crafted around monochromatic color theory and GSAP motion.",
    image: "/projects/tmb_chuupurple.png",
    tags: ["Vue.js", "GSAP", "TailwindCSS", "Color Theory"],
    github: "https://github.com/Brhylle/chuupurple",
    live: "https://chuupurple.vercel.app/",
  },
  {
    index: "06",
    title: "CPU Scheduling Calculator",
    subtitle: "Interactive Systems Tool",
    description:
      "An interactive web simulator visualizing FCFS, SJF, and Priority CPU scheduling algorithms in real time.",
    image: "/projects/tmb_cpuscheduler.png",
    tags: ["Laravel", "PHP", "TailwindCSS", "JavaScript"],
    github: "https://github.com/Brhylle/CpuSchedulingCalculator",
    live: "https://chuupurplesrcpuschedulingcalc.vercel.app",
  },
];

export default function ProjectsSection() {
  const flagshipThumbnail = FEATURED_PORTFOLIO.live
    ? getLivePreviewUrl(FEATURED_PORTFOLIO.live)
    : FEATURED_PORTFOLIO.fallbackImage;

  return (
    <section
      id="projects"
      className="relative border-t border-border/60 py-28 px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-suit">
              03 / Selected Work
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              Featured projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            From computer vision and embedded robotics to high-scoring web
            interfaces engineered for speed.
          </p>
        </motion.div>

        {/* Flagship spotlight: gmbr.dev with live site preview & Lighthouse metrics */}
        <motion.article
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="group mb-10 grid grid-cols-1 overflow-hidden rounded-xl border border-border/70 bg-surface/45 transition-colors duration-300 hover:border-suit/45 lg:grid-cols-12"
        >
          <a
            href={FEATURED_PORTFOLIO.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${FEATURED_PORTFOLIO.title} live website`}
            className="relative block aspect-[16/10] overflow-hidden border-b border-border/60 bg-background lg:col-span-5 lg:aspect-auto lg:min-h-[260px] lg:border-b-0 lg:border-r"
          >
            <img
              src={flagshipThumbnail}
              alt={`${FEATURED_PORTFOLIO.title} live preview`}
              loading="lazy"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.fallbackApplied) {
                  img.dataset.fallbackApplied = "true";
                  img.src = FEATURED_PORTFOLIO.fallbackImage;
                }
              }}
              className="h-full w-full object-cover object-top opacity-90 saturate-[0.9] transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:saturate-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/50 via-transparent to-transparent"
            />
            <span className="absolute left-4 top-4 rounded-full border border-foreground/10 bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
              {FEATURED_PORTFOLIO.index} · Flagship
            </span>
            <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-foreground/80 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              Live Preview
            </span>
          </a>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                    Performance &amp; Frontend Architecture
                  </span>
                  <h3 className="mt-1.5 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                    {FEATURED_PORTFOLIO.title}
                  </h3>
                </div>
                <a
                  href={FEATURED_PORTFOLIO.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit gmbr.dev live"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-suit text-background transition-colors hover:bg-suit-light"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {FEATURED_PORTFOLIO.description}
              </p>

              {/* Lighthouse metrics strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {FEATURED_PORTFOLIO.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-border/70 bg-background/60 px-3 py-2.5"
                  >
                    <div className="font-mono text-sm font-medium text-suit-light">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/50 pt-4">
              {FEATURED_PORTFOLIO.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] text-muted-foreground/80"
                >
                  #{tag.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {/* 2-column project grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {PROJECTS.map((project, idx) => {
            const thumbnailSrc = project.live
              ? getLivePreviewUrl(project.live)
              : project.image;

            const thumbnailContent = (
              <>
                <img
                  src={thumbnailSrc}
                  alt={
                    project.live
                      ? `${project.title} live website preview`
                      : project.title
                  }
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (project.live && !img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = "true";
                      img.src = project.image;
                    }
                  }}
                  className="h-full w-full object-cover object-top opacity-85 saturate-[0.82] transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:saturate-100"
                />
                <span className="absolute left-4 top-4 rounded-full border border-foreground/10 bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                  {project.index}
                </span>
                {project.live && (
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-foreground/80 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                    Live Preview
                  </span>
                )}
              </>
            );

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-border/70 bg-surface/40 transition-colors duration-300 hover:border-suit/40 hover:bg-surface/75"
              >
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website`}
                    className="relative block aspect-[16/10] overflow-hidden border-b border-border/60 bg-background"
                  >
                    {thumbnailContent}
                  </a>
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border/60 bg-background">
                    {thumbnailContent}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] text-suit">
                        {project.subtitle}
                      </span>
                      <h3 className="mt-1 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-suit-light">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-suit/60 hover:text-foreground"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-suit text-background transition-colors hover:bg-suit-light"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-muted-foreground/80"
                      >
                        #{tag.toLowerCase().replace(/\s+/g, "")}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
