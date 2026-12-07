"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative px-6 pb-16 pt-24 sm:pt-32">
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-[120px]" />

      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700"
        >
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          The modern API gateway
          <ArrowRight size={13} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl font-semibold leading-[1.1] tracking-tight text-zinc-950 sm:text-7xl lg:text-[84px]"
        >
          Every API.
          <br />
          <span className="text-blue-600">One control plane.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-8 text-zinc-500 sm:text-lg"
        >
          A powerful API gateway to route requests, enforce
          security, manage traffic and monitor everything
          from one simple interface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#dashboard"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Explore dashboard <ArrowRight size={16} />
          </a>

          <a
            href="#architecture"
            className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            <Terminal size={16} />
            How it works
          </a>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400">
          {["Smart routing", "Rate limiting", "API security"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-blue-600" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}