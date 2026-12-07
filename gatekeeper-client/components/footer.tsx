"use client"
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-zinc-100 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ShieldCheck size={18} />
            </div>
            <span className="font-bold tracking-tight text-zinc-900">
              gatekeeper.
            </span>
          </div>

          <p className="mt-3 text-xs text-zinc-400">
            One gateway. Total control.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-zinc-500">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#architecture" className="hover:text-blue-600">Architecture</a>
          <a href="#" className="hover:text-blue-600">Documentation</a>
          <a href="https://github.com" className="flex items-center gap-1 hover:text-blue-600">
            GitHub <ArrowUpRight size={12} />
          </a>
        </div>

        <p className="text-xs text-zinc-400">
          ©  Gatekeeper. Built for developers.
        </p>
      </div>
    </footer>
  );
}