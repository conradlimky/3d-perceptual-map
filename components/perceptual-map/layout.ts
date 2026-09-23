import { BRANDS, type Brand } from "./data"

// Positions are RELATIVE, not absolute.
//
// The raw scores in data.ts are anchored judgements ("how much protection does
// this deliver in absolute terms"), and on that basis nothing scored below 4.5
// on Performance — because no brand sold in Watsons is actually weak at UV
// protection. That left 45% of the Performance axis permanently empty.
//
// A perceptual map compares brands against each other, not against bare skin,
// so each axis is rescaled here: the weakest brand in the set lands at 1, the
// strongest at 9.5, everything else in proportion. Edit the raw scores in
// data.ts and this re-derives itself — there is no second set of numbers to
// keep in sync.
const REL_LO = 1.0
const REL_HI = 9.5

// Disc sizing. Size encodes market share (r ∝ √share, because the eye reads a
// disc's AREA rather than its radius), and overlap resolution can shrink a disc
// below that if it would otherwise collide.
//
// With relative positions the set spreads out enough that nothing currently
// needs shrinking at all — so these are sized for logo legibility rather than
// for packing. The smallest disc is now 0.50 rather than 0.30.
const R_MAX = 0.9
const R_MIN = 0.5
/** clearance between two discs; no longer has to allow for a name label */
const GAP = 0.12
/** never shrink below this, or a small brand's logo becomes unreadable */
const R_FLOOR = 0.44

export interface Placed {
  brand: Brand
  pos: [number, number, number]
  /** radius actually used, after collision resolution */
  r: number
  /** radius share alone would have given — for reporting what got squeezed */
  rIdeal: number
  /** scores rescaled against the set, which is what the position shows */
  rel: { price: number; perf: number; eleg: number }
}

function rescale(values: number[]): number[] {
  const lo = Math.min(...values)
  const hi = Math.max(...values)
  const span = hi - lo || 1
  return values.map(v => REL_LO + ((v - lo) / span) * (REL_HI - REL_LO))
}

/** 0-10 score space -> world space, so 5 sits at the origin */
const toWorld = (v: number) => v - 5

export function layoutBrands(): Placed[] {
  const price = rescale(BRANDS.map(b => b.price))
  const perf = rescale(BRANDS.map(b => b.perf))
  const eleg = rescale(BRANDS.map(b => b.eleg))

  const pos: [number, number, number][] = BRANDS.map((_, i) => [
    toWorld(price[i]), toWorld(perf[i]), toWorld(eleg[i]),
  ])

  const shares = BRANDS.map(b => Math.sqrt(b.share))
  const lo = Math.min(...shares)
  const hi = Math.max(...shares)
  const span = hi - lo || 1
  const rIdeal = shares.map(s => R_MIN + ((s - lo) / span) * (R_MAX - R_MIN))
  const r = [...rIdeal]

  // Relax until nothing collides. Each pass shrinks a colliding pair
  // proportionally, so they stay in scale with each other while both fit.
  for (let pass = 0; pass < 60; pass++) {
    let touched = false
    for (let i = 0; i < BRANDS.length; i++) {
      for (let j = i + 1; j < BRANDS.length; j++) {
        const dx = pos[i][0] - pos[j][0]
        const dy = pos[i][1] - pos[j][1]
        const dz = pos[i][2] - pos[j][2]
        const d = Math.hypot(dx, dy, dz)
        const need = r[i] + r[j] + GAP
        if (need <= d) continue
        const k = Math.max(0.2, (d - GAP) / (r[i] + r[j]))
        r[i] = Math.max(R_FLOOR, r[i] * k)
        r[j] = Math.max(R_FLOOR, r[j] * k)
        touched = true
      }
    }
    if (!touched) break
  }

  return BRANDS.map((brand, i) => ({
    brand,
    pos: pos[i],
    r: r[i],
    rIdeal: rIdeal[i],
    rel: { price: price[i], perf: perf[i], eleg: eleg[i] },
  }))
}

export const PLACED = layoutBrands()
