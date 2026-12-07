
"use client";

import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  Globe2,
  ShieldCheck,
  Route,
  Zap,
  Server,
  CircleCheck,
  LockKeyhole,
  MoreHorizontal,
} from "lucide-react";

import Container from "./container";

const routes = [
  {
    method: "GET",
    endpoint: "/api/v1/users",
    destination: "users-service",
    status: "Active",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    method: "POST",
    endpoint: "/api/v1/auth/login",
    destination: "auth-service",
    status: "Active",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    method: "GET",
    endpoint: "/api/v1/products",
    destination: "products-service",
    status: "Active",
    color: "text-emerald-500 bg-emerald-500/10",
  },
];

const controls = [
  {
    icon: ShieldCheck,
    title: "Authentication",
    description: "Secure every endpoint",
    number: "01",
  },
  {
    icon: Zap,
    title: "Rate limiting",
    description: "Keep traffic under control",
    number: "02",
  },
  {
    icon: Route,
    title: "Smart routing",
    description: "Direct requests to services",
    number: "03",
  },
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="relative overflow-hidden border-t border-border"
    >
      <Container className="border-x">
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">

          {/* Subtle background decoration */}
          <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-primary/[0.06] blur-[100px]" />

          {/* Section heading */}
          <div className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5">
                <Activity size={13} className="text-primary" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Traffic management
                </span>
              </div>

              <h2 className="mt-5 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Every route.
                <br />
                <span className="text-muted-foreground">
                  One place to control.
                </span>
              </h2>
            </div>

            <div className="max-w-md lg:ml-auto lg:pb-1">
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                Manage how requests reach your backend services.
                Configure routes, protect endpoints and keep
                your API traffic organized through one gateway.
              </p>
            </div>
          </div>

          {/* Main visual */}
          <div className="relative mt-12 overflow-hidden rounded-xl border border-border bg-card shadow-sm">

            {/* Window header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted">
                  <Route size={17} className="text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Route manager
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Your API endpoints
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-medium text-emerald-600">
                  Gateway operational
                </span>
              </div>
            </div>

            {/* Route table */}
            <div className="p-4 sm:p-6">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">
                    Configured routes
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    API endpoints connected to your services
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Globe2 size={13} />
                  <span>Public API</span>
                </div>
              </div>

              {/* Table headings */}
              <div className="hidden grid-cols-[90px_1fr_1fr_90px] gap-4 border-b border-border px-3 pb-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:grid">
                <span>Method</span>
                <span>Endpoint</span>
                <span>Backend service</span>
                <span>Status</span>
              </div>

              {/* Routes */}
              <div className="divide-y divide-border">
                {routes.map((route) => (
                  <div
                    key={route.endpoint}
                    className="grid gap-3 px-3 py-4 transition-colors hover:bg-muted/40 sm:grid-cols-[90px_1fr_1fr_90px] sm:items-center sm:gap-4"
                  >
                    <div>
                      <span className={`inline-flex rounded px-2 py-1 font-mono text-[10px] font-semibold ${route.color}`}>
                        {route.method}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-medium">
                        {route.endpoint}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground sm:hidden">
                        {route.destination}
                      </p>
                    </div>

                    <div className="hidden items-center gap-2 sm:flex">
                      <Server
                        size={14}
                        className="text-muted-foreground"
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        {route.destination}
                      </span>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                        <CircleCheck size={13} />
                        {route.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom status */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-2">
                  <LockKeyhole size={14} className="text-primary" />
                  <span className="text-xs text-muted-foreground">
                    Centralized API access and routing
                  </span>
                </div>

                <span className="text-[10px] font-medium text-muted-foreground">
                  Illustrative preview
                </span>
              </div>
            </div>
          </div>

          {/* Feature strip */}
          <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {controls.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 bg-background p-5 transition-colors hover:bg-muted/40 sm:p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card transition-colors group-hover:border-primary/30 group-hover:bg-primary/[0.06]">
                    <Icon
                      size={18}
                      className="text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>
                      <span className="font-mono text-[9px] text-muted-foreground">
                        /{item.number}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </div>
              );
            })}
          </div>

          {/* Closing line */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Less complexity between your clients and services.
            </p>

            <a
              href="#features"
              className="inline-flex items-center gap-2 text-xs font-semibold text-primary transition-opacity hover:opacity-70"
            >
              Explore gateway capabilities
              <ArrowRight size={14} />
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
}
