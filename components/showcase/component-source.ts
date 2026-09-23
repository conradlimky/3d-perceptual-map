import { REGISTRIES, type CatalogItem, type RegistryKey } from "./catalog-data"

// Where an installed component came from.
//
// Worth being blunt about how this is worked out: the shadcn CLI writes no
// lockfile and leaves no record of which registry a component was pulled
// from, so nothing in the project actually stores this. What we can do is
// match the installed filename back to the catalogue. Across all ~1,130
// catalogued entries only 12 slugs appear in more than one registry, so a
// name match is usually decisive — but it is a match, not a receipt, which
// is why an ambiguous one lists every candidate instead of picking.
export type SourceResolution =
  | { kind: "exact"; registry: RegistryKey; label: string }
  | { kind: "inferred"; registry: RegistryKey; label: string }
  | { kind: "ambiguous"; registries: RegistryKey[]; label: string }
  | { kind: "unknown"; label: string }

// Anything you know for certain goes here and wins over name matching —
// e.g. a component you wrote yourself, or one whose origin you confirmed.
const KNOWN_SOURCES: Record<string, RegistryKey> = {}

export function resolveSource(slug: string, catalog: CatalogItem[]): SourceResolution {
  const known = KNOWN_SOURCES[slug]
  if (known) {
    return { kind: "exact", registry: known, label: REGISTRIES[known].label }
  }

  const matches = [...new Set(catalog.filter((i) => i.slug === slug).map((i) => i.registry))]

  if (matches.length === 1) {
    const registry = matches[0]
    return { kind: "inferred", registry, label: REGISTRIES[registry].label }
  }
  if (matches.length > 1) {
    return {
      kind: "ambiguous",
      registries: matches,
      label: matches.map((r) => REGISTRIES[r].label).join(" or "),
    }
  }
  return { kind: "unknown", label: "not in any catalogued registry" }
}
