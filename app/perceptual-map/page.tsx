import type { Metadata } from "next"
import { MapLoader } from "@/components/perceptual-map/map-loader"

export const metadata: Metadata = { title: "SUNPLAY 3D Perceptual Map" }

// Full-bleed: the map is the page. The view switcher and legend sit over the
// canvas rather than around it, so nothing steals vertical space.
export default function PerceptualMapPage() {
  return <MapLoader />
}
