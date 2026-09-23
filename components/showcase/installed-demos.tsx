import { Button } from "@/components/ui/button"
import { Globe } from "@/components/ui/globe"
import { AnimeJsDemo } from "@/components/showcase/anime-demo"
import { resolveSource } from "./component-source"
import type { CatalogItem } from "./catalog-data"

const VARIANTS = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const

function DemoCard({
  title,
  slug,
  catalog,
  sourceOverride,
  children,
}: {
  title: string
  /** Catalogue slug, used to work out which registry it came from. */
  slug?: string
  catalog: CatalogItem[]
  /** For things that aren't catalogued components, e.g. an npm package. */
  sourceOverride?: string
  children: React.ReactNode
}) {
  const source = sourceOverride ?? (slug ? resolveSource(slug, catalog).label : null)
  const inferred = !sourceOverride && slug ? resolveSource(slug, catalog).kind === "inferred" : false

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <div className="flex flex-col">
        <span className="font-mono text-sm text-card-foreground">{title}</span>
        {source && (
          <span className="text-xs text-muted-foreground">
            From {source}
            {inferred && " (matched by name)"}
          </span>
        )}
      </div>
      <div className="flex flex-1 items-center">{children}</div>
    </div>
  )
}

// Live demos for what's actually installed. Add a <DemoCard> here each time
// you install something new — the "Available" grid tracks install status on
// its own, this file is just the hand-written preview.
export function InstalledDemos({ catalog }: { catalog: CatalogItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <DemoCard title="button" slug="button" catalog={catalog}>
        <div className="flex flex-wrap gap-2">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
      </DemoCard>

      <DemoCard title="globe" slug="globe" catalog={catalog}>
        <div className="relative aspect-square w-full max-w-[220px]">
          <Globe />
        </div>
      </DemoCard>

      <DemoCard
        title="animejs"
        catalog={catalog}
        sourceOverride="the animejs npm package (a dependency, not a registry)"
      >
        <AnimeJsDemo />
      </DemoCard>
    </div>
  )
}
