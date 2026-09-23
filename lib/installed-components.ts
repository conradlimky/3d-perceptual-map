import fs from "node:fs"
import path from "node:path"

function slugsFromDir(dir: string): Set<string> {
  const slugs = new Set<string>()
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile() && /\.(tsx|ts)$/.test(entry.name)) {
        slugs.add(entry.name.replace(/\.(tsx|ts)$/, ""))
      }
    }
  } catch {
    // directory doesn't exist yet — fine, nothing installed there
  }
  return slugs
}

/**
 * Scans components/ui and hooks for files that match a catalog slug, so the
 * showcase page can mark items "Installed" automatically — no manual list
 * to keep in sync as you run `npx shadcn add @kokonutui/<slug>`.
 * Server-only (uses node:fs), safe to call from a Server Component.
 */
export function getInstalledSlugs(): Set<string> {
  const componentSlugs = slugsFromDir(path.join(process.cwd(), "components", "ui"))
  const hookSlugs = slugsFromDir(path.join(process.cwd(), "hooks"))
  return new Set([...componentSlugs, ...hookSlugs])
}
