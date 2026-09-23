"use client"

import dynamic from "next/dynamic"

// next/dynamic with ssr:false is only legal inside a Client Component, so this
// thin wrapper exists purely to hold it. Three.js touches window on import,
// which is why the scene must stay out of the server render.
const PerceptualMap3D = dynamic(
  () => import("./perceptual-map-3d").then((m) => m.PerceptualMap3D),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-[560px] place-items-center rounded-xl border border-border bg-muted/30 text-sm text-muted-foreground">
        Loading 3D scene…
      </div>
    ),
  }
)

export function MapLoader() {
  return <PerceptualMap3D />
}
