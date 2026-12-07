
import { ShieldCheck } from "lucide-react";
import Container from "./container";

export default function Navbar() {
  return (
    <header className="border-b border-border">
      <Container className="">
        <nav className="flex h-14 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ShieldCheck size={16} />
            </div>

            <span className="text-[15px] font-semibold tracking-tight">
              gatekeeper
            </span>
          </a>

          {/* Navigation */}
          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-6 text-[13px] text-muted-foreground sm:flex">
              <a href="#features" className="transition-colors hover:text-foreground">
                Features
              </a>

              <a href="#docs" className="transition-colors hover:text-foreground">
                Docs
              </a>
            </div>

            <a
              href="#dashboard"
              className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get started <span className="ml-1">↗</span>
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
