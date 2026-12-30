import {
  Copy01Icon,
  Download04Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import {
  GlassButton,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'
import { INSTALL_COMMANDS } from '@/data/siteContent'
import {
  formatBytes,
  type ReleaseArch,
  type ReleaseInfo,
} from '@/lib/release'

type InstallMethod = 'dmg' | 'homebrew' | 'curl'

export interface DownloadSectionProps {
  release: ReleaseInfo
  detectedArch: ReleaseArch
  loading: boolean
  onDirectDownload: (arch: ReleaseArch) => void
}

const INSTALL_TABS = [
  { value: 'dmg' as const, label: 'Direct DMG' },
  { value: 'homebrew' as const, label: 'Homebrew' },
  { value: 'curl' as const, label: 'curl' },
]

const ARCH_DESCRIPTIONS: Record<ReleaseArch, string> = {
  universal: 'Apple silicon + Intel Macs',
  arm64: 'M1–M4 smallest native build',
  x64: 'Native x86_64 Intel Macs',
}

const ARCH_ORDER: readonly ReleaseArch[] = ['universal', 'arm64', 'x64']

export function DownloadSection({
  release,
  detectedArch,
  loading,
  onDirectDownload,
}: DownloadSectionProps) {
  const [method, setMethod] = useState<InstallMethod>('dmg')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const curlCommand = INSTALL_COMMANDS.curlForTag(release.tag)

  const copyText = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      toast.success('Copied to clipboard', {
        description: label,
      })
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current))
      }, 2000)
    } catch {
      toast.error('Copy failed', {
        description: 'Select the command text and copy it manually.',
      })
    }
  }

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="font-sans text-[0.95rem] font-medium text-ink-secondary">
              {loading
                ? 'Checking latest GitHub release…'
                : release.isFallback
                  ? 'Direct GitHub latest binary links'
                  : `Latest release · ${release.tag}`}
            </p>
            <h2
              id="download-heading"
              className="font-sans text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink"
            >
              Download DroneLab for Mac.
            </h2>
            <p className="font-sans text-[1.12rem] leading-[1.5] text-ink-secondary sm:text-[1.22rem]">
              Choose the installer that matches this Mac.
            </p>
          </div>

          <GlassTabs<InstallMethod>
            aria-label="macOS installation method"
            size="lg"
            value={method}
            onValueChange={setMethod}
            options={INSTALL_TABS}
            className="font-sans"
          />
        </div>

        {method === 'dmg' && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ARCH_ORDER.map((arch) => {
              const asset = release.assets[arch]
              const isRecommended = arch === detectedArch
              return (
                <GlassCard key={arch} live className="flex h-full flex-col gap-5 p-6 !text-ink sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-sans text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.02em]">
                        {arch === 'arm64' ? 'Apple Silicon' : asset.label}
                      </h3>
                      <span className="font-sans text-[0.95rem] font-medium tabular-nums text-ink-secondary">
                        {formatBytes(asset.sizeBytes)} · DMG
                      </span>
                    </div>
                    {isRecommended && (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-current/20 bg-current/10 px-3 py-1 font-sans text-[0.8125rem] leading-none font-medium">
                        This Mac
                      </span>
                    )}
                  </div>

                  <p className="font-sans text-[1.02rem] leading-[1.55] text-ink-secondary">
                    {ARCH_DESCRIPTIONS[arch]}
                  </p>

                  <div className="mt-auto flex flex-col gap-4">
                    <code className="block truncate rounded-xl border border-current/12 bg-current/6 px-3 py-2 font-mono text-[0.875rem]">
                      {asset.filename}
                    </code>
                    <GlassButton
                      material={isRecommended ? 'tinted' : undefined}
                      size="md"
                      onClick={() => onDirectDownload(arch)}
                      icon={<HugeiconsIcon icon={Download04Icon} strokeWidth={1.8} />}
                      className={`w-full justify-center font-sans ${
                        isRecommended
                          ? 'bg-[#a64a2a] text-[#faf6ed] dark:bg-[#d97757] dark:text-[#000000]'
                          : 'border border-black/10 bg-[#f6f1e6] text-[#181613] dark:border-white/15 dark:bg-[#1c1c1f] dark:text-[#f5f4f0]'
                      }`}
                    >
                      Download {arch === 'universal' ? 'Universal' : arch === 'arm64' ? 'Apple Silicon' : 'Intel'}
                    </GlassButton>
                  </div>
                </GlassCard>
              )
            })}
          </div>
        )}

        {method === 'homebrew' && (
          <GlassCard live className="p-6 !text-ink sm:p-8">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-sans text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.02em]">
                    Install via Homebrew Cask
                  </h3>
                  <p className="font-sans text-[1.02rem] text-ink-secondary">
                    SHA-256 verified install into{' '}
                    <code className="font-mono text-[0.875rem]">/Applications</code>.
                  </p>
                </div>
                <GlassButton
                  size="md"
                  onClick={() =>
                    void copyText(INSTALL_COMMANDS.homebrew, 'homebrew', 'Homebrew install command')
                  }
                  icon={
                    <HugeiconsIcon
                      icon={copiedKey === 'homebrew' ? Tick02Icon : Copy01Icon}
                      strokeWidth={1.8}
                    />
                  }
                  className="font-sans"
                >
                  {copiedKey === 'homebrew' ? 'Copied' : 'Copy'}
                </GlassButton>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-current/15 bg-[#08080a] p-5 font-mono text-[0.95rem] leading-[1.7] text-[#f5f4f0]">
                <code>{INSTALL_COMMANDS.homebrew}</code>
              </pre>
            </div>
          </GlassCard>
        )}

        {method === 'curl' && (
          <GlassCard live className="p-6 !text-ink sm:p-8">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-sans text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.02em]">
                    Install with SHA-256 verification script
                  </h3>
                  <p className="font-sans text-[1.02rem] text-ink-secondary">
                    Detects arch, verifies SHA-256, installs {release.tag}.
                  </p>
                </div>
                <GlassButton
                  size="md"
                  onClick={() => void copyText(curlCommand, 'curl', 'curl installer command')}
                  icon={
                    <HugeiconsIcon
                      icon={copiedKey === 'curl' ? Tick02Icon : Copy01Icon}
                      strokeWidth={1.8}
                    />
                  }
                  className="font-sans"
                >
                  {copiedKey === 'curl' ? 'Copied' : 'Copy'}
                </GlassButton>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-current/15 bg-[#08080a] p-5 font-mono text-[0.95rem] leading-[1.7] text-[#f5f4f0]">
                <code>{curlCommand}</code>
              </pre>
            </div>
          </GlassCard>
        )}
      </div>
    </section>
  )
}

export default DownloadSection
