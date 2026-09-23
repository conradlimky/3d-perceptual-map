"use client"

import { useEffect, useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { REGISTRIES, type CatalogItem } from "./catalog-data"
import { canEmbed, previewUrl } from "./preview-url"

// Only ever ONE of these is mounted at a time, and the <iframe> is destroyed
// on close. That matters: each cross-origin frame boots an entire third-party
// site in its own renderer process (~50-100MB). A grid that embedded every
// card at once would eat gigabytes.
export function PreviewModal({ item, onClose }: { item: CatalogItem; onClose: () => void }) {
  const url = previewUrl(item)
  const embeddable = canEmbed(item)
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  // A frame that a site refuses to display still fires onload, so a timer is
  // the only reliable "this isn't going to show up" signal.
  useEffect(() => {
    if (!embeddable) return
    const t = setTimeout(() => setTimedOut(true), 8000)
    return () => clearTimeout(t)
  }, [embeddable])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title ?? item.slug} preview`}
    >
      <div
        className="flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-mono text-sm text-card-foreground">{item.slug}</span>
            <span className="truncate text-xs text-muted-foreground">
              {REGISTRIES[item.registry].label}
              {item.title ? ` · ${item.title}` : ""}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "xs" })}
            >
              Open in new tab
            </a>
            <Button type="button" variant="ghost" size="xs" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>

        <div className="relative flex-1 bg-background">
          {embeddable ? (
            <>
              <iframe
                src={url}
                title={`${item.slug} preview`}
                className="h-full w-full"
                sandbox="allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setLoaded(true)}
              />
              {!loaded && !timedOut && (
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground">
                  Loading {REGISTRIES[item.registry].label}…
                </div>
              )}
              {timedOut && !loaded && (
                <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted-foreground">
                  <span>
                    This page didn&rsquo;t load in the frame — the site may be blocking embedding.
                    Use &ldquo;Open in new tab&rdquo; above.
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="grid h-full place-items-center p-6">
              <div className="flex max-w-sm flex-col items-center gap-3 text-center">
                <p className="text-sm text-muted-foreground">
                  {REGISTRIES[item.registry].label} blocks being embedded in other sites, so this
                  one can only be viewed on its own page.
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "sm" })}
                >
                  Open {item.slug} on {REGISTRIES[item.registry].label}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
