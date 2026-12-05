"use client"
import Container from "@/components/container";
import {Button} from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="min-h-[60vh] bg-slate-50">
      <Container
        maxWidth="6xl"
        className="flex min-h-[60vh] items-center justify-center border-x border-neutral-200 px-6 "
      >
        <div className="flex w-full max-w-3xl flex-col items-center justify-center text-center">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            API Gateway Platform
          </span>

          <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:text-5xl md:text-6xl">
            Your APIs. One Gateway.
            <br />
            <span className="text-blue-600">Total Control.</span>
          </h1>

          <h2 className="mt-5 text-base font-medium leading-7 text-slate-800 sm:text-lg">
            Connect your services. Define your routes.
            <br className="hidden sm:block" />
            Let Gatekeeper handle the traffic.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            A centralized API Gateway platform that helps
            organizations manage, secure, and route traffic
            across their backend services.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button>
              Create Organization
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Button>

            <Button variant="secondary">
              Explore Documentation
            </Button>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Built for developers. Designed for control.
          </p>

        </div>
      </Container>
    </section>
  );
}
