import { ArrowUpRight } from 'lucide-react'
import React from 'react'

const Cta = () => {
  return (
    
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-5 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Ready to simplify your API infrastructure?
            </h2>

            <p className="mt-2 text-[13px] text-muted-foreground">
              Get started with Gatekeeper.
            </p>
          </div>

          <a
            href="#dashboard"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get started <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
  )
}

export default Cta