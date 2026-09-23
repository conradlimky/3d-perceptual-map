import type { Metadata } from "next"
import { MapLoader } from "@/components/perceptual-map/map-loader"

const PAGE_URL = "https://3d-perceptual-map.vercel.app/perceptual-map"
const BLURB =
  "Interactive 3D perceptual map of the Singapore sun-care category: price, protection performance and cosmetic elegance across eleven brands."

// The tags below exist so embed engines treat this page as PLAYABLE MEDIA
// rather than as an article to show a link card for.
//
// Canva's embed app resolves URLs through Iframely, and Iframely only returns
// an interactive <iframe> when a page advertises itself as rich media — via
// Open Graph video, a Twitter player card, or VideoObject data. Without these,
// the very same URL resolves to title + description + favicon, which is what
// Canva then draws: a static card you can click, not a map you can orbit.
//
// The player URL is this page itself, which is safe because nothing here sets
// X-Frame-Options or a frame-ancestors policy, so the page is free to be
// framed inside itself by a third-party embedder.
export const metadata: Metadata = {
  title: "SUNPLAY 3D Perceptual Map",
  description: BLURB,
  openGraph: {
    type: "video.other",
    title: "SUNPLAY 3D Perceptual Map",
    description: BLURB,
    url: PAGE_URL,
    videos: [
      { url: PAGE_URL, secureUrl: PAGE_URL, type: "text/html", width: 1280, height: 720 },
    ],
  },
  // Exactly ONE twitter:card must be emitted. Setting these through `other`
  // let Next.js also generate its own `twitter:card: summary` from openGraph,
  // so the page advertised two card types at once and Iframely saw
  // `card: ["player", "summary"]` — ambiguous, and no player embed came back.
  // Declaring the card through Next's own `twitter` field replaces that block
  // rather than adding to it.
  twitter: {
    card: "player",
    title: "SUNPLAY 3D Perceptual Map",
    description: BLURB,
    players: [
      { playerUrl: PAGE_URL, streamUrl: PAGE_URL, width: 1280, height: 720 },
    ],
  },
  other: {
    "og:video:iframe": PAGE_URL,
  },
}

// Full-bleed: the map is the page. The view switcher and legend sit over the
// canvas rather than around it, so nothing steals vertical space.
export default function PerceptualMapPage() {
  return <MapLoader />
}
