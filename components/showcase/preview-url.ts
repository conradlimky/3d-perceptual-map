import type { CatalogItem, RegistryKey } from "./catalog-data"

// Which registries will render inside an <iframe>.
//
// Verified 2026-09-23 by loading each registry's own docs page in a real
// browser inside a cross-origin iframe and looking at the result: five
// rendered their page normally, magicui.design stayed blank (it refuses
// to be framed), so its cards link out instead of embedding.
export const EMBEDDABLE: Record<RegistryKey, boolean> = {
  shadcn: true,
  kokonutui: true,
  magicui: false,
  watermelon: true,
  "motion-primitives": true,
  bklit: true,
  // animejs.com refuses framing too — verified the same way as magicui.
  animejs: false,
}

// Watermelon splits its registry across two kinds of page, confirmed
// against https://ui.watermelon.sh/sitemap.xml:
//
//  - numbered registry items (button-1 … button-38, tabs-1 … tabs-26) are
//    variants all shown together on one page per component, at
//    /components/<base>
//  - everything else, including the "-base" theme variants, lives at
//    /animated-components/<slug>
const WATERMELON_COMPONENT_PAGES = new Set([
  "accordion", "alerts", "avatar", "badge", "breadcrumb", "button",
  "button-group", "calendar", "card", "checkbox", "collapsible", "combobox",
  "data-table", "date-picker", "dialog", "dropdown-menu", "form",
  "input-mask", "input-otp", "pagination", "popover", "radio-group",
  "select", "sheet", "sonner", "switch", "table", "tabs", "textarea",
  "tooltip",
])

// Registry slug -> page slug, where Watermelon's page is named differently.
const WATERMELON_PAGE_ALIASES: Record<string, string> = {
  alert: "alerts",
}

function watermelonUrl(slug: string): string {
  const numbered = /^(.+)-\d+$/.exec(slug)
  if (numbered) {
    const base = WATERMELON_PAGE_ALIASES[numbered[1]] ?? numbered[1]
    if (WATERMELON_COMPONENT_PAGES.has(base)) {
      return `https://ui.watermelon.sh/components/${base}`
    }
  }
  // "-base" entries are theme variants of the same component, same page.
  return `https://ui.watermelon.sh/animated-components/${slug.replace(/-base$/, "")}`
}

/** The registry's own page showing this component running. */
export function previewUrl(item: CatalogItem): string {
  switch (item.registry) {
    case "shadcn":
      return `https://ui.shadcn.com/docs/components/${item.slug}`
    case "kokonutui":
      return `https://kokonutui.com/docs/components/${item.slug}`
    case "magicui":
      return `https://magicui.design/docs/components/${item.slug}`
    case "motion-primitives":
      return `https://motion-primitives.com/docs/${item.slug}`
    // ui.bklit.com/docs/* 302-redirects to bklit.com/docs/*, so go straight there.
    case "bklit":
      return `https://bklit.com/docs/components/${item.slug}`
    case "watermelon":
      return watermelonUrl(item.slug)
    // slug is already the docs path, e.g. "utilities/stagger".
    case "animejs":
      return `https://animejs.com/documentation/${item.slug}`
  }
}

export function canEmbed(item: CatalogItem): boolean {
  return EMBEDDABLE[item.registry]
}
