import { Cancel01Icon, Maximize01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import {
  GlassButton,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog'
import { METRICS, SHOWCASE_ITEMS, type ShowcaseItem } from '@/data/siteContent'

type ShowcaseId = ShowcaseItem['id']

const SHOWCASE_TAB_OPTIONS = SHOWCASE_ITEMS.map((item) => ({
  value: item.id,
  label: item.label,
}))

export function DemoShowcaseSection() {
  const [activeId, setActiveId] = useState<ShowcaseId>('demo')
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const activeIndex = SHOWCASE_ITEMS.findIndex((item) => item.id === activeId)
  const activeItem = SHOWCASE_ITEMS[activeIndex >= 0 ? activeIndex : 0]
  const assetSrc = `${import.meta.env.BASE_URL}${activeItem.src}`

  const stepItem = (delta: -1 | 1) => {
    const nextIndex = (activeIndex + delta + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
    setActiveId(SHOWCASE_ITEMS[nextIndex].id)
  }

  return (
    <section
      id="demo"
      aria-labelledby="demo-heading"
      className="relative z-10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        {/* Compact visual header */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <p className="font-sans text-[0.95rem] font-medium text-ink-secondary">
              Studio walkthrough
            </p>
            <h2
              id="demo-heading"
              className="font-sans text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink"
            >
              Studio in motion.
            </h2>
          </div>

          <div className="max-w-full overflow-x-auto pb-1">
            <GlassTabs<ShowcaseId>
              aria-label="DroneLab showcase views"
              size="lg"
              value={activeId}
              onValueChange={setActiveId}
              options={SHOWCASE_TAB_OPTIONS}
              className="font-sans"
            />
          </div>
        </div>

        {/* Main 16:10 showcase stage + 6-tile thumbnail filmstrip */}
        <GlassCard live className="overflow-hidden p-3 !text-ink sm:p-5">
          <div className="flex flex-col gap-4 sm:gap-5">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#08080a]">
              <img
                key={activeItem.id}
                src={assetSrc}
                alt={activeItem.alt}
                loading={activeItem.id === 'demo' ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover object-center transition-opacity duration-300"
              />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${activeItem.title} in full view`}
                className="absolute inset-0 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              />

              <div className="pointer-events-none absolute right-3 bottom-3 sm:right-4 sm:bottom-4">
                <GlassButton
                  size="md"
                  onClick={() => setLightboxOpen(true)}
                  icon={<HugeiconsIcon icon={Maximize01Icon} strokeWidth={1.8} />}
                  className="pointer-events-auto font-sans"
                >
                  Inspect
                </GlassButton>
              </div>
            </div>

            {/* Single-line technical caption */}
            <div className="flex flex-col gap-1 px-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-sans text-[1.3rem] leading-[1.2] font-semibold tracking-[-0.02em] sm:text-[1.45rem]">
                  {activeItem.title}
                </h3>
                <span className="font-sans text-[0.9rem] text-ink-secondary">
                  {activeItem.caption}
                </span>
              </div>
            </div>

            {/* 6-tile thumbnail filmstrip */}
            <div
              role="group"
              aria-label="Showcase thumbnails"
              className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3"
            >
              {SHOWCASE_ITEMS.map((item) => {
                const isActive = item.id === activeItem.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    aria-label={`View ${item.title}`}
                    className={`group/thumb flex cursor-pointer flex-col gap-1.5 rounded-xl p-1 text-left transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive ? 'opacity-100' : 'opacity-72 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#08080a] transition-[box-shadow,transform] duration-200 ${
                        isActive
                          ? 'ring-2 ring-accent ring-offset-2 ring-offset-transparent'
                          : 'border border-current/15 group-hover/thumb:scale-[1.02] motion-reduce:group-hover/thumb:scale-100'
                      }`}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${item.src}`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <span
                      className={`truncate px-0.5 font-sans text-[0.8125rem] leading-tight ${
                        isActive ? 'font-semibold' : 'font-medium opacity-85'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </GlassCard>

        {/* Full-screen GlassDialog lightbox inspector */}
        <GlassDialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <GlassDialogContent className="!w-[min(72rem,calc(100vw-2rem))] !rounded-[28px] !p-4 !text-ink sm:!p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <GlassDialogTitle className="!font-serif !text-[1.5rem] !leading-[1.2] !font-normal sm:!text-[1.8rem]">
                  {activeItem.title}
                </GlassDialogTitle>
                <GlassDialogDescription className="!mt-0 !font-mono !text-[0.875rem] !leading-[1.4] !opacity-80">
                  {activeItem.caption}
                </GlassDialogDescription>
              </div>
              <GlassDialogClose
                aria-label="Close preview"
                className="!h-10 !w-10 shrink-0 !px-0"
              >
                <HugeiconsIcon icon={Cancel01Icon} strokeWidth={1.8} className="size-4" />
              </GlassDialogClose>
            </div>

            <div className="min-h-0 overflow-hidden rounded-[20px] bg-[#08080a]">
              <img
                src={assetSrc}
                alt={activeItem.alt}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <GlassDialogFooter stack={false} className="!mx-0 !mt-0 justify-between">
              <div className="flex flex-wrap items-center gap-2 !grow-0 !basis-auto">
                <GlassButton
                  size="md"
                  onClick={() => stepItem(-1)}
                  className="font-sans"
                >
                  Previous
                </GlassButton>
                <GlassButton
                  size="md"
                  onClick={() => stepItem(1)}
                  className="font-sans"
                >
                  Next
                </GlassButton>
              </div>
              <GlassDialogClose variant="quiet" className="!grow-0 !basis-auto font-sans">
                Done
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>

        {/* Source-linked specification index (replaces oversized stat cards) */}
        <GlassCard live className="overflow-hidden p-5 !text-ink sm:p-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-current/12 pb-3">
            <h3 className="font-sans text-[0.875rem] font-semibold tracking-[-0.01em]">
              Verified specification index
            </h3>
            <span className="font-mono text-[0.8125rem] opacity-75">
              Each value links to source code, docs, or live API
            </span>
          </div>
          <dl
            aria-label="DroneLab verified specifications"
            className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {METRICS.map((metric, idx) => {
              const smColStart = idx % 2 === 0
              const lgColStart = idx % 3 === 0
              const borderClasses = [
                'border-b border-current/10 pb-3',
                idx >= METRICS.length - 1 ? 'border-b-0 pb-0' : '',
                idx >= METRICS.length - 2 ? 'sm:border-b-0 sm:pb-0' : '',
                idx >= METRICS.length - 3 ? 'lg:border-b-0 lg:pb-0' : '',
                smColStart ? 'sm:border-l-0 sm:pl-0' : 'sm:border-l sm:pl-4',
                lgColStart ? 'lg:border-l-0 lg:pl-0' : 'lg:border-l lg:pl-4',
              ].join(' ')
              return (
              <div
                key={metric.label}
                className={`flex flex-col gap-1 ${borderClasses}`}
              >
                <dt className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-sans text-[0.92rem] font-semibold">
                    {metric.label}
                  </span>
                  <span className="font-mono text-[1rem] font-medium tabular-nums text-accent">
                    {metric.value}
                  </span>
                </dt>
                <dd className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[0.8125rem] leading-snug opacity-80">
                  <span>{metric.detail}</span>
                  <a
                    href={metric.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-current/35 underline-offset-4 transition-opacity hover:opacity-100 hover:decoration-current"
                  >
                    {metric.sourceLabel} ↗
                  </a>
                </dd>
              </div>
              )
            })}
          </dl>
        </GlassCard>
      </div>
    </section>
  )
}

export default DemoShowcaseSection
