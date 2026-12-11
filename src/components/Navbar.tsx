import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
        }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
        >
          <span className="h-2 w-2 rounded-full bg-suit transition-transform duration-200 group-hover:scale-125" />
          <span className="font-mono tracking-tight">gmbr.dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/projects/Resume 121126 - Dela Cruz, Jheizon Brhylle.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-3.5 py-1.5 font-mono text-[11px] text-foreground/90 transition-colors duration-200 hover:border-suit/60 hover:text-suit-light"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 text-muted-foreground transition-colors hover:text-foreground md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-b border-border/70 bg-background/95 px-6 pb-5 pt-2 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/projects/Dela_Cruz_Jheizon_Brhylle_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-1 inline-flex w-fit rounded-full border border-border px-4 py-1.5 font-mono text-xs text-suit-light"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
