"use client";

import {
  Globe,
  ShieldCheck,
  Server,
  ArrowRight,
  Database,
} from "lucide-react";

const services = [
  { name: "User Service", port: "3001" },
  { name: "Product Service", port: "3002" },
  { name: "Order Service", port: "3003" },
];

import { motion } from "motion/react";

export default function Architecture() {
  return (
    <section id="architecture" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Architecture
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            One entry point.
            <br />
            <span className="text-zinc-400">Multiple possibilities.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-500">
            Every request passes through Gatekeeper before reaching
            your backend services. One centralized place to manage
            your API traffic.
          </p>
        </div>

        <div className="mt-16 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-12">
          <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:gap-8">
            {/* Client */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex w-full max-w-[190px] flex-col items-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100">
                <Globe size={23} />
              </div>

              <p className="mt-4 text-sm font-semibold">API Client</p>
              <p className="mt-1 text-xs text-zinc-400">
                Incoming requests
              </p>
            </motion.div>

            <ArrowRight className="rotate-90 text-blue-500 lg:rotate-0" />

            {/* Gateway */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="w-full max-w-[240px] rounded-2xl border-2 border-blue-500 bg-white p-6 shadow-xl shadow-blue-100"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ShieldCheck size={24} />
              </div>

              <p className="mt-4 text-base font-bold text-zinc-950">
                Gatekeeper
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                API Gateway
              </p>

              <div className="mt-5 space-y-2">
                {["Authentication", "Rate Limiting", "Smart Routing"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700"
                    >
                      ✓ {item}
                    </div>
                  )
                )}
              </div>
            </motion.div>

            <ArrowRight className="rotate-90 text-blue-500 lg:rotate-0" />

            {/* Services */}
            <div className="flex w-full max-w-[210px] flex-col gap-3">
              {services.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100">
                    <Server size={17} className="text-zinc-600" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-zinc-800">
                      {service.name}
                    </p>
                    <p className="mt-1 text-[10px] text-zinc-400">
                      Port :{service.port}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}