import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-100 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={21} />
          </div>

          <span className="text-lg font-bold tracking-tight">
            gatekeeper<span className="text-blue-600">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-500 md:flex">
          <a href="#features" className="transition hover:text-black">
            Features
          </a>
          <a href="#architecture" className="transition hover:text-black">
            Architecture
          </a>
          <a href="#dashboard" className="transition hover:text-black">
            Dashboard
          </a>
          <a href="#footer" className="transition hover:text-black">
            Documentation
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 sm:block"
          >
            {/* <Github size={19} /> */}
          </a>

          <a
            href="#"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Get started <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}