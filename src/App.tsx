import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  DroneLabBackdrop3D,
  type SceneControlsState,
} from '@/components/background/DroneLabBackdrop3D'
import { GlassStyles, GlassSurfaceProvider } from '@/components/liquid-glass'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { TopNavBar } from '@/components/navigation/TopNavBar'
import { ArchitectureSection } from '@/components/sections/ArchitectureSection'
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection'
import { DemoShowcaseSection } from '@/components/sections/DemoShowcaseSection'
import { DownloadSection } from '@/components/sections/DownloadSection'
import { FooterSection } from '@/components/sections/FooterSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { REPO_URL, STUDIO_URL } from '@/data/siteContent'
import {
  detectMacArch,
  formatBytes,
  triggerDirectDownload,
  useLatestRelease,
  type ReleaseArch,
} from '@/lib/release'
import { toggleTheme, useTheme } from '@/lib/theme'

const SECTION_IDS = ['overview', 'demo', 'capabilities', 'architecture', 'download'] as const

const INITIAL_SCENE_CONTROLS: SceneControlsState = {
  chapter: 'auto',
  wireframe: false,
  rays: true,
  rotorSpeed: 1,
}

export function App() {
  const theme = useTheme()
  const { release, loading } = useLatestRelease()
  const detectedArch = useMemo<ReleaseArch>(() => detectMacArch(), [])

  const [activeSection, setActiveSection] = useState<string>('overview')
  const [sceneControls] = useState<SceneControlsState>(INITIAL_SCENE_CONTROLS)

  // Track visible chapter section via IntersectionObserver for TopNavBar highlighting.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestId: string | null = null
        let bestRatio = 0
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }
        if (bestId) {
          setActiveSection(bestId)
        }
      },
      {
        rootMargin: '-18% 0px -32% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleToggleTheme = useCallback(() => {
    toggleTheme()
  }, [])

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    setActiveSection(sectionId)
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  const handleDirectDownload = useCallback(
    (arch: ReleaseArch = detectedArch) => {
      const asset = release.assets[arch]
      triggerDirectDownload(asset)
      toast.success(`Downloading DroneLab ${release.version}`, {
        description: `${asset.filename} · ${formatBytes(asset.sizeBytes)} — starting in your browser`,
      })
    },
    [detectedArch, release],
  )

  return (
    <GlassSurfaceProvider surface="hybrid">
      <GlassStyles />
      <GlassToaster side="bottom" align="start" title="DroneLab" />

      <div className="relative min-h-screen w-full overflow-x-clip bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-surface-elevated focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:font-semibold focus:text-ink focus:ring-2 focus:ring-accent"
        >
          Skip to content
        </a>

        {/* Fixed full-viewport WebGL2 3D robotics backdrop */}
        <DroneLabBackdrop3D theme={theme} controls={sceneControls} />

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-[linear-gradient(90deg,rgba(243,238,227,0.88)_0%,rgba(243,238,227,0.55)_42%,rgba(243,238,227,0.12)_72%,transparent_100%)] dark:bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.48)_44%,rgba(0,0,0,0.12)_74%,transparent_100%)]"
        />

        {/* Floating Liquid Glass navigation bar */}
        <TopNavBar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
          latestVersion={release.version}
          onDirectDownload={() => handleDirectDownload(detectedArch)}
          studioUrl={STUDIO_URL}
          repoUrl={REPO_URL}
        />

        {/* Editorial scrolling chapters */}
        <main id="main-content" className="relative z-10 w-full">
          <HeroSection
            theme={theme}
            detectedArch={detectedArch}
            onDirectDownload={handleDirectDownload}
            onNavigateSection={handleNavigateSection}
          />
          <DemoShowcaseSection />
          <CapabilitiesSection />
          <ArchitectureSection />
          <DownloadSection
            release={release}
            detectedArch={detectedArch}
            loading={loading}
            onDirectDownload={handleDirectDownload}
          />
        </main>

        <FooterSection
          theme={theme}
          latestVersion={release.version}
          onToggleTheme={handleToggleTheme}
        />
      </div>
    </GlassSurfaceProvider>
  )
}

export default App
