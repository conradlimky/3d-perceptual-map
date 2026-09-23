"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  REGISTRIES,
  installCommand,
  isInstallable,
  type CatalogCategory,
  type CatalogItem,
  type RegistryKey,
} from "./catalog-data"
import { canEmbed, previewUrl } from "./preview-url"
import { resolveSource } from "./component-source"
import { PreviewModal } from "./preview-modal"

const CATEGORIES: (CatalogCategory | "All")[] = [
  "All",
  "Buttons",
  "Texts",
  "Cards",
  "Backgrounds",
  "AI",
  "Navigation",
  "Inputs",
  "Layout",
  "Data",
  "Feedback",
  "Other",
  "Hooks",
  "Utility",
]

const LIBRARIES: (RegistryKey | "All")[] = [
  "All",
  "shadcn",
  "kokonutui",
  "magicui",
  "watermelon",
  "motion-primitives",
  "bklit",
  "animejs",
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      type="button"
      variant="outline"
      size="xs"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {
          // clipboard not available — nothing to fall back to in-browser
        }
      }}
    >
      {copied ? "Copied" : "Copy"}
    </Button>
  )
}

function CatalogCard({
  item,
  isInstalled,
  registryHasNoDescriptions,
  onPreview,
  catalog,
}: {
  item: CatalogItem
  isInstalled: boolean
  onPreview: () => void
  catalog: CatalogItem[]
  /** True when NO item from this registry has a description loaded, which
   *  means the catalog just hasn't been generated yet — different from a
   *  registry that genuinely ships no description for this one component. */
  registryHasNoDescriptions: boolean
}) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-mono text-sm text-card-foreground">{item.slug}</span>
          {item.title && item.title.toLowerCase() !== item.slug.replace(/-/g, " ") && (
            <span className="text-xs text-muted-foreground">{item.title}</span>
          )}
        </div>
        {isInstalled ? (
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            Installed
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {REGISTRIES[item.registry].label}
          </span>
        )}
      </div>

      {isInstalled && (() => {
        const source = resolveSource(item.slug, catalog)
        return (
          <p className="text-xs text-muted-foreground">
            From <span className="text-foreground">{source.label}</span>
            {source.kind === "inferred" && " (matched by name — nothing records this)"}
            {source.kind === "ambiguous" && " — same slug exists in both, so this is a guess"}
          </p>
        )
      })()}

      {/* What the thing actually is — shown for anything not yet installed,
          so you can tell whether it's worth adding without installing it. */}
      {!isInstalled && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {item.description ??
            (registryHasNoDescriptions ? (
              <>
                Descriptions for {REGISTRIES[item.registry].label} haven&rsquo;t been pulled in yet
                — run{" "}
                <code className="rounded bg-muted px-1 py-0.5">npm run generate:catalogs</code>.{" "}
                <a
                  href={previewUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Or see it on {REGISTRIES[item.registry].label}
                </a>
                .
              </>
            ) : (
              <>
                This registry ships no description for this one.{" "}
                <a
                  href={previewUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  See it on {REGISTRIES[item.registry].label}
                </a>
                .
              </>
            ))}
        </p>
      )}

      {!isInstalled && (
        <div className="mt-auto flex flex-col gap-1.5">
          {isInstallable(item) ? (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-muted px-2 py-1.5">
              <code className="truncate text-xs text-muted-foreground">{installCommand(item)}</code>
              <CopyButton text={installCommand(item)} />
            </div>
          ) : (
            <div className="rounded-lg bg-muted px-2 py-1.5">
              <code className="text-xs text-muted-foreground">
                already installed — import from &quot;animejs&quot;
              </code>
            </div>
          )}
          <Button type="button" variant="secondary" size="xs" onClick={onPreview}>
            {canEmbed(item) ? "Preview" : "View on site"}
          </Button>
        </div>
      )}
    </div>
  )
}

export function ShowcaseCatalog({
  catalog,
  installedSlugs,
}: {
  catalog: CatalogItem[]
  installedSlugs: string[]
}) {
  const installed = useMemo(() => new Set(installedSlugs), [installedSlugs])
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All")
  const [library, setLibrary] = useState<(typeof LIBRARIES)[number]>("All")
  // One preview at a time — see the note in preview-modal.tsx on why.
  const [previewing, setPreviewing] = useState<CatalogItem | null>(null)

  const filtered = catalog.filter((item) => {
    const q = query.toLowerCase()
    const matchesQuery =
      q === "" ||
      item.slug.toLowerCase().includes(q) ||
      (item.title?.toLowerCase().includes(q) ?? false) ||
      (item.description?.toLowerCase().includes(q) ?? false)
    const matchesCategory = category === "All" || item.category === category
    const matchesLibrary = library === "All" || item.registry === library
    return matchesQuery && matchesCategory && matchesLibrary
  })

  const described = filtered.filter((i) => i.description).length

  // Registries where nothing at all has a description — i.e. their catalog
  // was generated before descriptions were captured, rather than the
  // registry genuinely having none.
  const undescribedRegistries = useMemo(() => {
    const seen = new Map<RegistryKey, boolean>()
    for (const item of catalog) {
      seen.set(item.registry, (seen.get(item.registry) ?? false) || Boolean(item.description))
    }
    return new Set([...seen.entries()].filter(([, has]) => !has).map(([key]) => key))
  }, [catalog])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name or description…"
          className="h-8 w-full rounded-lg border border-border bg-background px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-1.5">
          {LIBRARIES.map((lib) => (
            <Button
              key={lib}
              type="button"
              size="xs"
              variant={library === lib ? "default" : "secondary"}
              onClick={() => setLibrary(lib)}
            >
              {lib === "All" ? "All libraries" : REGISTRIES[lib].label}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <Button
              key={c}
              type="button"
              size="xs"
              variant={category === c ? "default" : "ghost"}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        {filtered.length} of {catalog.length} items · {described} with descriptions ·{" "}
        {installed.size} installed in this project
      </p>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
          {library === "watermelon" ? (
            <>
              Watermelon UI&rsquo;s catalog isn&rsquo;t populated in this project yet. Run{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">npm run generate:catalogs</code>{" "}
              from a terminal with normal internet access, then reload this page.
            </>
          ) : (
            "No components match these filters."
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <CatalogCard
            key={`${item.registry}/${item.slug}`}
            item={item}
            isInstalled={installed.has(item.slug)}
            registryHasNoDescriptions={undescribedRegistries.has(item.registry)}
            onPreview={() => setPreviewing(item)}
            catalog={catalog}
          />
        ))}
      </div>

      {previewing && (
        <PreviewModal item={previewing} onClose={() => setPreviewing(null)} />
      )}
    </div>
  )
}
