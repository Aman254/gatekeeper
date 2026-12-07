"use client"

export default function Footer() {
  return (
<footer
        id="docs"
        className="border-t border-border"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center">
          <span className="text-[12px] font-semibold">
            gatekeeper.
          </span>

          <p className="text-[11px] text-muted-foreground">
            ©  Gatekeeper. Built for developers.
          </p>

          <div className="flex gap-5 text-[11px] text-muted-foreground">
            <a
              href="#docs"
              className="transition-colors hover:text-foreground"
            >
              Documentation
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
  );
}