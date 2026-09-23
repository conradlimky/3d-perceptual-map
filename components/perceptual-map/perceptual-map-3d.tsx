"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Billboard, Line, OrbitControls, Text } from "@react-three/drei"
import * as THREE from "three"
import { BRANDS, AXES } from "./data"
import { PLACED, type Placed } from "./layout"

// Traditional perceptual map: the axes cross at the MIDDLE, so a score of 5
// sits at the origin and everything reads as above/below average.
const HALF = 5
const AXIS_END = HALF + 1.2
const BG = "#111110"

/** Camera presets. The three flat ones look straight down an axis, which
 *  reproduces the corresponding 2D perceptual map exactly. */
const VIEWS = {
  free:      { label: "3D",                     pos: [13, 10, 13] },
  priceperf: { label: "Price × Performance",    pos: [0, 0, 19] },
  perfeleg:  { label: "Performance × Elegance", pos: [19, 0, 0] },
  priceeleg: { label: "Price × Elegance",       pos: [0, 19, 0.001] },
} as const
type ViewKey = keyof typeof VIEWS

/** One full axis through the origin, labelled at both ends.
 *
 *  It fades out as it turns to face the camera. An axis pointing straight at
 *  you carries no readable information — it's a dot, and its labels pile onto
 *  the centre of the screen — so this both declutters manual rotation AND
 *  handles the presets for free: "Price × Performance" looks down the Elegance
 *  axis, so Elegance fades on its own without any special-casing. */
function Axis({
  dir, color, name, lo, hi,
}: {
  dir: [number, number, number]
  color: string
  name: string
  lo: string
  hi: string
}) {
  const { camera } = useThree()
  const axisVec = useMemo(() => new THREE.Vector3(...dir).normalize(), [dir])
  const camVec = useMemo(() => new THREE.Vector3(), [])
  const [vis, setVis] = useState(1)

  useFrame(() => {
    // controls always target the origin, so the camera's position IS the view
    // direction from the centre of the plot
    camVec.copy(camera.position).normalize()
    const facing = Math.abs(axisVec.dot(camVec)) // 1 = pointing at camera
    const target = THREE.MathUtils.clamp((0.93 - facing) / 0.2, 0, 1)
    // quantise so we re-render on ~20 steps of the fade rather than every frame
    const q = Math.round(target * 20) / 20
    setVis((prev) => (Math.abs(prev - q) > 1e-3 ? q : prev))
  })

  if (vis <= 0.001) return null

  const pos: [number, number, number] = [dir[0] * AXIS_END, dir[1] * AXIS_END, dir[2] * AXIS_END]
  const neg: [number, number, number] = [-pos[0], -pos[1], -pos[2]]
  const off = 0.62

  return (
    <group>
      <Line
        points={[neg, pos]}
        color={color}
        lineWidth={1.6}
        transparent
        opacity={0.85 * vis}
      />
      <Billboard position={[pos[0] + dir[0] * off, pos[1] + dir[1] * off, pos[2] + dir[2] * off]}>
        <Text fontSize={0.4} color={color} anchorX="center" anchorY="middle" fontWeight={700} fillOpacity={vis}>
          {name}
        </Text>
        <Text position={[0, -0.42, 0]} fontSize={0.29} color="#9a9a92" anchorX="center" anchorY="middle" fillOpacity={vis}>
          {hi} ▸
        </Text>
      </Billboard>
      <Billboard position={[neg[0] - dir[0] * off, neg[1] - dir[1] * off, neg[2] - dir[2] * off]}>
        <Text fontSize={0.29} color="#9a9a92" anchorX="center" anchorY="middle" fillOpacity={vis}>
          ◂ {lo}
        </Text>
      </Billboard>
    </group>
  )
}

/** A brand marker: a flat white disc that always faces the camera, sized by
 *  market share, carrying the brand's logo.
 *
 *  No sphere geometry anywhere — a sphere hid the logo behind its own surface.
 *  The logo rect is INSCRIBED in the disc: for a rect of aspect a fitting a
 *  circle of radius R, h = 2R/√(a²+1) and w = a·h. Sizing it any other way
 *  lets square logos push their corners past the rim. */
function BrandDisc({
  placed, onHover, dimmed,
}: {
  placed: Placed
  onHover: (p: Placed | null, e?: { x: number; y: number }) => void
  dimmed: boolean
}) {
  const { brand, pos, r } = placed
  const [logo, setLogo] = useState<{ tex: THREE.Texture; aspect: number } | null>(null)
  const [hovered, setHovered] = useState(false)
  const discRef = useRef<THREE.Group>(null)
  const scaleTarget = useMemo(() => new THREE.Vector3(1, 1, 1), [])

  useEffect(() => {
    let cancelled = false
    new THREE.TextureLoader().load(
      `/brand-logos/${brand.slug}.png`,
      (tex) => {
        if (cancelled) { tex.dispose(); return }
        tex.colorSpace = THREE.SRGBColorSpace
        const img = tex.image as { width: number; height: number } | undefined
        setLogo({ tex, aspect: img && img.height ? img.width / img.height : 1 })
      },
      undefined,
      () => { /* no logo supplied — initials fallback, not an error */ }
    )
    return () => { cancelled = true }
  }, [brand.slug])

  useFrame(() => {
    if (!discRef.current) return
    const t = hovered ? 1.16 : 1
    scaleTarget.set(t, t, t)
    discRef.current.scale.lerp(scaleTarget, 0.18)
  })

  const initials = useMemo(
    () => brand.id.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map(w => w[0]).join("").slice(0, 3).toUpperCase(),
    [brand.id]
  )

  // inscribe the logo in the white face, with a little breathing room
  const rFace = r * 0.9
  const rInner = rFace * 0.9
  const aspect = logo?.aspect ?? 1
  const logoH = (2 * rInner) / Math.sqrt(aspect * aspect + 1)
  const logoW = aspect * logoH

  const y = pos[1]
  const faceOpacity = dimmed ? 0.16 : 1

  return (
    <group position={pos}>
      {/* drop line to the central plane — reads as distance from average
          Performance, and without it height is unjudgeable in 3D */}
      <Line
        points={[[0, -y, 0], [0, 0, 0]]}
        color="#7d7d75"
        lineWidth={1}
        transparent
        opacity={dimmed ? 0.06 : 0.28}
      />
      <mesh position={[0, -y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[r * 0.3, 24]} />
        <meshBasicMaterial color="#7d7d75" transparent opacity={dimmed ? 0.08 : 0.35} />
      </mesh>

      <Billboard>
        <group ref={discRef}>
          {/* neutral rim, just enough to separate the white face from the
              dark background */}
          <mesh
            onPointerOver={(e) => { e.stopPropagation(); setHovered(true); onHover(placed, { x: e.clientX, y: e.clientY }) }}
            onPointerMove={(e) => { e.stopPropagation(); onHover(placed, { x: e.clientX, y: e.clientY }) }}
            onPointerOut={(e) => { e.stopPropagation(); setHovered(false); onHover(null) }}
          >
            <circleGeometry args={[r, 48]} />
            <meshBasicMaterial
              color={hovered ? "#ffffff" : "#c9c9c0"}
              transparent
              opacity={dimmed ? 0.2 : 1}
              toneMapped={false}
            />
          </mesh>

          <mesh position={[0, 0, 0.004]}>
            <circleGeometry args={[rFace, 48]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={faceOpacity} toneMapped={false} />
          </mesh>

          {logo ? (
            <mesh position={[0, 0, 0.008]}>
              <planeGeometry args={[logoW, logoH]} />
              <meshBasicMaterial map={logo.tex} transparent opacity={faceOpacity} toneMapped={false} />
            </mesh>
          ) : (
            <Text
              position={[0, 0, 0.008]}
              fontSize={rFace * 0.6}
              color="#1a1a19"
              anchorX="center"
              anchorY="middle"
              fillOpacity={dimmed ? 0.3 : 1}
            >
              {initials}
            </Text>
          )}
        </group>
      </Billboard>
    </group>
  )
}

function Scene({
  view, onHover, focus,
}: {
  view: ViewKey
  onHover: (p: Placed | null, e?: { x: number; y: number }) => void
  focus: string | null
}) {
  const controls = useRef<{ target: THREE.Vector3; update: () => void } | null>(null)
  const { camera } = useThree()
  const goal = useRef(new THREE.Vector3(...VIEWS.free.pos))
  const flying = useRef(false)
  const origin = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useEffect(() => {
    goal.current.set(...(VIEWS[view].pos as unknown as [number, number, number]))
    flying.current = true
  }, [view])

  useFrame(() => {
    if (!flying.current) return
    camera.position.lerp(goal.current, 0.1)
    if (controls.current) {
      controls.current.target.lerp(origin, 0.1)
      controls.current.update()
    }
    if (camera.position.distanceTo(goal.current) < 0.05) {
      camera.position.copy(goal.current)
      if (controls.current) {
        controls.current.target.copy(origin)
        controls.current.update()
      }
      flying.current = false
    }
  })

  const cancelFly = () => { flying.current = false }
  const ticks = [-5, -2.5, 2.5, 5]

  return (
    <>
      {/* every material here is unlit MeshBasicMaterial, so no lights needed */}
      <group>
        {ticks.map((t) => (
          <group key={`g${t}`}>
            <Line points={[[t, 0, -HALF], [t, 0, HALF]]} color="#2e2e2b" lineWidth={1} />
            <Line points={[[-HALF, 0, t], [HALF, 0, t]]} color="#2e2e2b" lineWidth={1} />
          </group>
        ))}
        <Line
          points={[[-HALF, 0, -HALF], [HALF, 0, -HALF], [HALF, 0, HALF], [-HALF, 0, HALF], [-HALF, 0, -HALF]]}
          color="#3a3a36"
          lineWidth={1}
        />
      </group>

      <Axis dir={[1, 0, 0]} color="#4d94ea" name={AXES.price.name} lo={AXES.price.lo} hi={AXES.price.hi} />
      <Axis dir={[0, 1, 0]} color="#f07a45" name={AXES.perf.name} lo={AXES.perf.lo} hi={AXES.perf.hi} />
      <Axis dir={[0, 0, 1]} color="#24c088" name={AXES.eleg.name} lo={AXES.eleg.lo} hi={AXES.eleg.hi} />

      {/* origin marker — a flat ring, not a sphere */}
      <Billboard>
        <mesh>
          <ringGeometry args={[0.05, 0.085, 24]} />
          <meshBasicMaterial color="#6f6f68" transparent opacity={0.9} />
        </mesh>
      </Billboard>

      {PLACED.map((p) => (
        <BrandDisc
          key={p.brand.id}
          placed={p}
          onHover={onHover}
          dimmed={focus !== null && focus !== p.brand.id}
        />
      ))}

      <OrbitControls
        ref={controls as never}
        onStart={cancelFly}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={6}
        maxDistance={40}
        makeDefault
      />
    </>
  )
}

export function PerceptualMap3D() {
  const [view, setView] = useState<ViewKey>("free")
  const [hover, setHover] = useState<{ placed: Placed; x: number; y: number } | null>(null)
  const [focus, setFocus] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  const onHover = (p: Placed | null, e?: { x: number; y: number }) => {
    if (!p || !e) return setHover(null)
    setHover({ placed: p, x: e.x, y: e.y })
  }

  return (
    <div className="fixed inset-0" style={{ background: BG }}>
      {failed ? (
        <div className="grid h-full place-items-center p-6 text-center text-sm text-neutral-400">
          This browser couldn&rsquo;t start WebGL, so the 3D view can&rsquo;t render.
        </div>
      ) : (
        <Canvas
          camera={{ position: [13, 10, 13], fov: 42 }}
          dpr={[1, 2]}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", () => setFailed(true))
          }}
          fallback={
            <div className="grid h-full place-items-center text-sm text-neutral-400">
              WebGL unavailable in this browser.
            </div>
          }
        >
          <color attach="background" args={[BG]} />
          <Suspense fallback={null}>
            <Scene view={view} onHover={onHover} focus={focus} />
          </Suspense>
        </Canvas>
      )}

      <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-col gap-2">
        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {(Object.keys(VIEWS) as ViewKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setView(k)}
              className={[
                "h-8 rounded-lg border px-3 text-xs font-medium backdrop-blur transition-colors",
                view === k
                  ? "border-white/25 bg-white/15 text-white"
                  : "border-white/10 bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-neutral-200",
              ].join(" ")}
            >
              {VIEWS[k].label}
            </button>
          ))}
        </div>
        <span className="pointer-events-none text-[11px] text-neutral-500">
          drag to orbit · scroll to zoom · position is relative to the set · disc size ≈ market share
        </span>
      </div>

      <div className="absolute bottom-5 left-5 z-10 flex max-w-[min(90vw,680px)] flex-wrap gap-x-3 gap-y-1.5">
        {BRANDS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setFocus(focus === b.id ? null : b.id)}
            className={[
              "rounded px-1.5 py-0.5 text-[11px] transition-colors",
              focus === b.id
                ? "bg-white/15 font-semibold text-white"
                : focus !== null
                  ? "text-neutral-600 hover:text-neutral-400"
                  : "text-neutral-400 hover:text-neutral-200",
            ].join(" ")}
          >
            {b.id}
          </button>
        ))}
        {focus && (
          <button
            type="button"
            onClick={() => setFocus(null)}
            className="px-1.5 py-0.5 text-[11px] text-neutral-500 underline underline-offset-2 hover:text-neutral-300"
          >
            clear
          </button>
        )}
      </div>

      {hover && (
        <div
          className="pointer-events-none fixed z-50 max-w-[300px] rounded-lg border border-white/10 bg-neutral-900/95 p-3 text-xs text-neutral-300 shadow-xl backdrop-blur"
          style={{
            left: Math.min(hover.x + 16, (typeof window !== "undefined" ? window.innerWidth : 1200) - 320),
            top: Math.min(hover.y + 16, (typeof window !== "undefined" ? window.innerHeight : 800) - 200),
          }}
        >
          <div className="mb-1.5 flex items-center gap-1.5">
            <b className="text-white">{hover.placed.brand.name}</b>
            <span className="text-neutral-500">· {hover.placed.brand.parent}</span>
          </div>
          <div className="mb-1.5 text-neutral-400">
            Price {hover.placed.rel.price.toFixed(1)} · Performance{" "}
            {hover.placed.rel.perf.toFixed(1)} · Elegance {hover.placed.rel.eleg.toFixed(1)}
            <span className="text-neutral-600"> (relative to set, 1–9.5)</span>
            <br />~{hover.placed.brand.share}% share
          </div>
          {hover.placed.r < hover.placed.rIdeal - 1e-6 && (
            <div className="mb-1.5 text-amber-400/80">
              disc shrunk {Math.round((1 - hover.placed.r / hover.placed.rIdeal) * 100)}% to clear its
              neighbours — size understates share here
            </div>
          )}
          <p className="leading-relaxed text-neutral-400">{hover.placed.brand.note}</p>
        </div>
      )}
    </div>
  )
}
