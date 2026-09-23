import type { Metadata } from "next"
import { COMPONENT_CATALOG } from "@/components/showcase/catalog-data"
import { WATERMELON_CATALOG } from "@/components/showcase/catalog-watermelon"
import { ANIMEJS_CATALOG } from "@/components/showcase/catalog-animejs"
import { REGISTRY_NOTES } from "@/components/showcase/registry-notes"
import { ShowcaseCatalog } from "@/components/showcase/showcase-client"
import { InstalledDemos } from "@/components/showcase/installed-demos"
import { getInstalledSlugs } from "@/lib/installed-components"

export const metadata: Metadata = {
  title: "Component Showcase",
}

export default function ShowcasePage() {
  const installedSlugs = Array.from(getInstalledSlugs())
  const catalog = [...COMPONENT_CATALOG, ...WATERMELON_CATALOG, ...ANIMEJS_CATALOG]
  const described = catalog.filter((i) => i.description).length

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Component showcase
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Live previews of every component installed in this project, plus the full catalog
          across shadcn/ui, kokonutui, Magic UI, Watermelon UI, Motion-Primitives, Bklit UI and
          anime.js.
          Anything not yet installed shows what it actually is, taken from that registry&rsquo;s own
          metadata — so you can tell whether it&rsquo;s worth adding before you add it, and a
          Preview that opens it running on its own site. Installed status is detected
          automatically from{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">components/ui</code>, and each
          installed card shows which registry it came from.
        </p>
        <p className="max-w-2xl text-xs text-muted-foreground">
          {described} of {catalog.length} catalog entries carry a description. The rest link out to
          their registry instead of guessing — run{" "}
          <code className="rounded bg-muted px-1 py-0.5">npm run generate:catalogs</code> to pull in
          any that have been added since.
        </p>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium text-foreground">Installed</h2>
        <InstalledDemos catalog={catalog} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium text-foreground">Available ({catalog.length})</h2>
        <ShowcaseCatalog catalog={catalog} installedSlugs={installedSlugs} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium text-foreground">Other libraries</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Not browsable as install-one-component catalogs:
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REGISTRY_NOTES.map((entry) => (
            <div
              key={entry.label}
              className="flex flex-col gap-2 rounded-xl border border-border bg-card p-3.5"
            >
              <a
                href={entry.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-card-foreground hover:underline"
              >
                {entry.label}
              </a>
              <p className="text-xs text-muted-foreground">{entry.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
