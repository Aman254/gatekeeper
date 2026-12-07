
"use client";

import { ArrowRight } from "lucide-react";
import Container from "./container";

export default function Hero() {
  return (
    <section className=" ">
      <Container className="border-x pb-10 pt-24">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            API infrastructure
          </div>

          <h1 className="text-[38px] font-semibold leading-[1.13] tracking-[-0.045em] sm:text-[52px]">
            One gateway.
            <br />
            <span className="text-muted-foreground">
              Every API, under control.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-[14px] leading-7 text-muted-foreground">
            A simple, powerful API gateway to route requests,
            secure endpoints and monitor traffic from one place.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get started <ArrowRight size={14} />
            </a>

            <a
              href="#features"
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Explore features
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
