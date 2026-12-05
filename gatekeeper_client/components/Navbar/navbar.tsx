
"use client";

import Link from "next/link";
import Container from "../container";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <Container
        maxWidth="6xl"
        className="flex items-center justify-between border-x border-neutral-200 py-3"
      >
        {/* Brand */}
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-[#26262B]"
        >
          Gate<span className="text-blue-600">Keeper</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            href="/docs"
            className="hidden text-sm font-medium text-neutral-500 transition-colors hover:text-blue-600 sm:block"
          >
            Documentation
          </Link>

          <Link
            href="/login"
            className="text-sm font-medium text-[#26262B] transition-colors hover:text-blue-600"
          >
            Login
          </Link>

          <Button
            
            className="h-9 rounded-md border border-white/40 bg-gradient-to-b from-[#3275FF] to-[#285DF5] px-4 text-sm font-medium text-white shadow-[0_2px_8px_rgba(40,93,245,0.25),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all hover:brightness-105 active:scale-[0.98]"
          >
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </Container>
    </nav>
  );
}
