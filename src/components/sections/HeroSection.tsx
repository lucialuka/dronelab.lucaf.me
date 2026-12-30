import { ArrowDown01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { InteractiveAsciiLogo } from '@/components/ascii/InteractiveAsciiLogo'
import { GlassActionButton, GlassButton } from '@/components/liquid-glass'
import { STUDIO_URL } from '@/data/siteContent'
import type { ReleaseArch } from '@/lib/release'
import type { ThemeName } from '@/lib/theme'

export interface HeroSectionProps {
  theme: ThemeName
  detectedArch: ReleaseArch
  onDirectDownload: (arch: ReleaseArch) => void
  onNavigateSection: (sectionId: string) => void
}

export function HeroSection({
  theme,
  detectedArch,
  onDirectDownload,
  onNavigateSection,
}: HeroSectionProps) {
  const handlePrimaryDownload = async () => {
    onDirectDownload(detectedArch)
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 360)
    })
  }

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-x-clip px-5 pt-32 pb-10 sm:min-h-[90vh] sm:px-8 sm:pt-24 sm:pb-12"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-7">
        <div className="w-full max-w-[760px]">
          <InteractiveAsciiLogo theme={theme} />
        </div>

        <div className="flex max-w-4xl flex-col gap-3.5 sm:gap-4">
          <h1
            id="hero-heading"
            className="font-sans text-[clamp(2.35rem,5vw,4.15rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink text-balance"
          >
            Fly, train, and reshape robots in a living 3D studio.
          </h1>
          <p className="max-w-3xl font-sans text-[clamp(1.05rem,1.5vw,1.28rem)] leading-[1.5] font-normal text-ink-secondary text-pretty">
            Try it out in browser:{' '}
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-current"
            >
              dronelab-web.lucaf.me
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <GlassActionButton
            material="tinted"
            size="lg"
            pendingLabel="Starting"
            successLabel="Downloading"
            resetAfter={4500}
            onAction={handlePrimaryDownload}
            className="font-sans bg-[#a64a2a] text-[#faf6ed] dark:bg-[#d97757] dark:text-[#000000]"
          >
            Download for Mac
          </GlassActionButton>

          <GlassButton
            asChild
            size="lg"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={1.8} />}
            className="font-sans"
          >
            <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer">
              Open Web Studio
            </a>
          </GlassButton>
        </div>

        <div className="pt-2 sm:pt-4">
          <button
            type="button"
            onClick={() => onNavigateSection('demo')}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full py-1.5 font-sans text-[0.95rem] font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>See the studio</span>
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              strokeWidth={1.8}
              className="size-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
