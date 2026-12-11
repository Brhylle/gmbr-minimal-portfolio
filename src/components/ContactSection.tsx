import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

const EMAIL = "emperador.jheizonbrhylle@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Brhylle", icon: "fa-brands fa-github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/delacruzjheizonbrhylle", icon: "fa-brands fa-linkedin" },
  { label: "X", href: "https://x.com/dlcrzjhznbrhyle", icon: "fa-brands fa-x-twitter" },
  { label: "Instagram", href: "https://www.instagram.com/gmbr.dev/", icon: "fa-brands fa-instagram" },
  { label: "Facebook", href: "https://www.facebook.com/gmbr.dev", icon: "fa-brands fa-facebook" },
  { label: "Viber", href: "https://viber.me/09242455458", icon: "fa-brands fa-viber" },
  { label: "WhatsApp", href: "https://wa.me/09242455458", icon: "fa-brands fa-whatsapp" },
  { label: "Telegram", href: "https://t.me/gmbrhylle", icon: "fa-brands fa-telegram" },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-border/60 py-28 px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative mb-6">
            <div className="h-16 w-16 overflow-hidden rounded-full border border-suit/40 bg-surface p-0.5">
              <img
                src="/portrait.jpg"
                alt="Jheizon Brhylle"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
            <span
              className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-background bg-brass"
              title="Open to inquiries"
            />
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-suit">
            04 / Contact
          </span>

          <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            Let&rsquo;s build something{" "}
            <span className="font-serif italic text-suit-light">thoughtful.</span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Open for collaborations, freelance projects, or a quick conversation
            about engineering, design and AI.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-suit px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-suit-light"
            >
              <span>{EMAIL}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-3 font-mono text-xs text-muted-foreground transition-colors hover:border-suit/50 hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-brass" />
                  <span className="text-brass">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-surface/40 text-base text-muted-foreground transition-all duration-200 hover:border-suit/50 hover:bg-surface-elevated hover:text-suit-light"
              >
                <i className={social.icon} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
