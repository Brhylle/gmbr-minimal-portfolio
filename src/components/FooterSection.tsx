export default function FooterSection() {
  return (
    <footer className="border-t border-border/60 py-8 px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <p className="font-mono text-[11px]">
          &copy; {new Date().getFullYear()} Jheizon Brhylle Dela Cruz · GMBR Creatives
        </p>

        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground/70">
          <span>Palette</span>
          <span className="h-2 w-2 rounded-full bg-[#0D1117] ring-1 ring-border" />
          <span className="h-2 w-2 rounded-full bg-[#6D94B8]" />
          <span className="h-2 w-2 rounded-full bg-[#23334E]" />
          <span className="h-2 w-2 rounded-full bg-[#C6A46C]" />
        </div>
      </div>
    </footer>
  );
}
