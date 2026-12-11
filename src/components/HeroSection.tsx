import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, Check, FileText } from "lucide-react";

const ROLES = [
  {
    title: "Software Developer",
    statement:
      "Building clean, fast web applications and thoughtful digital portfolios without unnecessary complexity.",
  },
  {
    title: "Graphic Designer",
    statement:
      "Crafting cohesive visual systems rooted in color theory, typography, and disciplined minimalism.",
  },
  {
    title: "AI Data Operations",
    statement:
      "Architecting computer vision pipelines and human-in-the-loop multimodal datasets with precision.",
  },
  {
    title: "Video Editor",
    statement:
      "Shaping narrative pacing and visual polish so every frame communicates with clarity.",
  },
];

const PALETTE = [
  { name: "Backdrop", hex: "#0D1117" },
  { name: "Suit", hex: "#6D94B8" },
  { name: "Tie", hex: "#23334E" },
  { name: "Watch", hex: "#C6A46C" },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 24 });

  const portraitX = useTransform(smoothX, [0, 1], [6, -6]);
  const portraitY = useTransform(smoothY, [0, 1], [4, -4]);
  const glowLeft = useTransform(smoothX, [0, 1], ["20%", "65%"]);
  const glowTop = useTransform(smoothY, [0, 1], ["25%", "65%"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const currentRole = ROLES[roleIndex];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-background pt-20 pb-16 px-6"
    >
      {/* Subtle studio ambient key-light that follows pointer */}
      <motion.div
        aria-hidden="true"
        style={{ left: glowLeft, top: glowTop }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-suit/[0.06] blur-[120px]"
      />

      {/* Whisper-quiet grid grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grain opacity-40"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left: Seamlessly fused studio portrait (gaze leads rightward into typography) */}
        <div
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-12 bottom-16 rounded-full bg-suit/[0.09] blur-3xl"
            />

            <motion.div
              style={{ x: portraitX, y: portraitY }}
              className="relative h-full w-full"
            >
              <img
                src="/portrait.jpg"
                alt="Jheizon Brhylle Dela Cruz studio portrait"
                className="portrait-mask h-full w-full object-cover object-top select-none"
                draggable={false}
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/80 to-transparent"
            />
          </div>

          {/* Minimal portrait-derived color study */}
          <div className="mt-2 flex items-center justify-center gap-4 lg:justify-start lg:pl-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
              Palette
            </span>
            <div className="h-px w-6 bg-border" />
            <div className="flex items-center gap-2.5">
              {PALETTE.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  title={`${swatch.name} — ${swatch.hex} (click to copy)`}
                  className="group relative flex items-center justify-center"
                  aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                >
                  <span
                    className="block h-3.5 w-3.5 rounded-full border border-foreground/20 transition-transform duration-200 group-hover:scale-125"
                    style={{ backgroundColor: swatch.hex }}
                  />
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] text-brass min-w-[72px]">
              {copiedHex ? (
                <span className="inline-flex items-center gap-1">
                  <Check className="h-2.5 w-2.5" />
                  {copiedHex}
                </span>
              ) : (
                ""
              )}
            </span>
          </div>
        </div>

        {/* Right: Minimal editorial typography & actions */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:pl-8 lg:text-left">
          <div
            className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            <span>Rizal, Philippines</span>
            <span className="text-border">/</span>
            <span>gmbr.dev</span>
          </div>

          <h1
            className="mt-6 text-4xl font-light tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            Jheizon Brhylle
            <span className="mt-2 block text-muted-foreground font-light">
              Creative{" "}
              <span className="inline-block min-w-[200px] sm:min-w-[260px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentRole.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="inline-block font-serif italic font-normal text-suit-light"
                  >
                    {currentRole.title}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </h1>

          <div className="mt-7 min-h-[3.5rem] max-w-lg">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={currentRole.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="text-sm leading-relaxed text-muted-foreground sm:text-base"
              >
                {currentRole.statement}
              </motion.p>
            </AnimatePresence>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-suit px-6 py-3 text-sm font-medium text-background transition-all duration-200 hover:bg-suit-light"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="/projects/Resume 121126 - Dela Cruz, Jheizon Brhylle.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-6 py-3 text-sm font-medium text-foreground/90 transition-colors duration-200 hover:border-suit/50 hover:text-foreground"
            >
              <FileText className="h-4 w-4 text-suit" />
              <span>Resume</span>
            </a>
          </div>

          <div
            className="mt-14 flex w-full max-w-lg items-center justify-between border-t border-border/70 pt-6 font-mono text-[11px] text-muted-foreground/80"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/50">
                Focus
              </span>
              <span className="mt-0.5 block text-foreground/80">
                Software Engineering &amp; AI Ops
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/50">
                Current
              </span>
              <span className="mt-0.5 block text-foreground/80">
                Data Annotator · Physical Intelligence
              </span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to profile"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground/50 transition-colors hover:text-suit lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <span className="h-6 w-px bg-gradient-to-b from-suit/60 to-transparent" />
      </a>
    </section>
  );
}
