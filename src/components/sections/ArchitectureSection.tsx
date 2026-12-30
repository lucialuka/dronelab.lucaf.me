import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { SystemArchitectureVisual } from '@/components/sections/SystemArchitectureVisual'
import { ARCHITECTURE_ITEMS } from '@/data/siteContent'

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative z-10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        {/* Compact header — zero intro paragraph */}
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="font-sans text-[0.95rem] font-medium text-ink-secondary">
            6-DoF · GIS · RL
          </p>
          <h2
            id="architecture-heading"
            className="font-sans text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink"
          >
            Physics to policy.
          </h2>
        </div>

        {/* Full-width interactive system dataflow diagram */}
        <SystemArchitectureVisual />

        {/* Compact 4-item spec accordion (starts collapsed) */}
        <div className="max-w-4xl">
          <GlassAccordion variant="tiles" collapsible>
            {ARCHITECTURE_ITEMS.map((item) => (
              <GlassAccordionItem key={item.id} value={item.id} className="py-2 !text-ink">
                <GlassAccordionTrigger className="!py-4 !font-sans !text-[1.2rem] !leading-[1.25] !font-semibold !no-underline hover:!opacity-90 sm:!text-[1.3rem]">
                  <span className="flex flex-col items-start gap-1 pr-4">
                    <span>{item.title}</span>
                    <span className="font-mono text-[0.8125rem] font-medium opacity-75">
                      {item.subtitle}
                    </span>
                  </span>
                </GlassAccordionTrigger>
                <GlassAccordionContent className="!pb-5">
                  <dl className="grid grid-cols-1 gap-4 border-t border-current/12 pt-4 sm:grid-cols-2">
                    {item.specs.map((spec) => (
                      <div key={spec.k} className="flex flex-col gap-1">
                        <dt className="font-mono text-[0.8125rem] leading-none font-medium opacity-75">
                          {spec.k}
                        </dt>
                        <dd className="font-serif text-[1.08rem] leading-[1.35]">
                          {spec.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordion>
        </div>
      </div>
    </section>
  )
}

export default ArchitectureSection
