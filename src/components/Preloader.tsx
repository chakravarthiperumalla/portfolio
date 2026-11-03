import { useEffect, useRef, useState } from 'react'
import { techIcons } from '../data/techIcons'
import { profile } from '../data/profile'
import { Logo } from './ui/Logo'

type ThreeModule = typeof import('three')
type SVGLoaderClass = (typeof import('three/addons/loaders/SVGLoader.js'))['SVGLoader']

type Props = {
  /** Called once the curtain should lift. Always called exactly once. */
  onDone: () => void
}

/** How long the symbols take to reach the logo. */
const DRIFT_MS = 2600
/** The curtain never outstays this, however slow the network is. */
const HARD_CEILING_MS = 6000
/** World-space height of the orthographic frustum. */
const VIEW_HEIGHT = 10

/** Ease-in-out cubic. Slow to leave, slow to arrive — the "drift" in drift. */
function ease(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Resolves a CSS colour to a plain sRGB string.
 *
 * This is not ceremony. The design tokens are authored in `oklch()`, and
 * `getComputedStyle` hands those back serialised as `lab()` — which THREE.Color
 * cannot parse. It warns once per mesh and silently leaves the colour white, so
 * the whole swarm turns white and vanishes against cream in light mode. The 2D
 * canvas is the one API that will convert any colour the browser understands
 * into bytes, so the swarm tracks the real tokens in both themes.
 */
function resolveColor(css: string, fallback: string): string {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return fallback

  ctx.fillStyle = fallback
  ctx.fillStyle = css // an unparseable value leaves the fallback in place
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return `rgb(${r}, ${g}, ${b})`
}

/**
 * Builds a flat, centred, unit-height geometry from one simple-icons path.
 * The icons are a 24×24 SVG viewBox with Y pointing down, so the geometry is
 * centred and then flipped to match three's Y-up world.
 */
function geometryFromPath(
  THREE: ThreeModule,
  SVGLoader: SVGLoaderClass,
  loader: InstanceType<SVGLoaderClass>,
  path: string,
) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}"/></svg>`
  const shapes = loader.parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p))
  if (shapes.length === 0) return null

  const geometry = new THREE.ShapeGeometry(shapes)
  geometry.center()
  geometry.scale(1, -1, 1)

  // Normalise every mark to the same visual height, whatever its own bounds.
  geometry.computeBoundingBox()
  const box = geometry.boundingBox
  if (box) {
    const height = box.max.y - box.min.y
    if (height > 0) geometry.scale(1 / height, 1 / height, 1)
  }
  return geometry
}

/**
 * Builds and runs the swarm. Returns its own teardown, or undefined if this
 * machine cannot give us a WebGL context — in which case the curtain simply
 * stays the plain panel it already is.
 */
function startSwarm(
  canvas: HTMLCanvasElement,
  bar: HTMLSpanElement | null,
  THREE: ThreeModule,
  SVGLoader: SVGLoaderClass,
): (() => void) | undefined {
  let renderer: InstanceType<ThreeModule['WebGLRenderer']>
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  } catch {
    return undefined
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  camera.position.z = 10

  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    const aspect = w / h
    camera.left = (-VIEW_HEIGHT * aspect) / 2
    camera.right = (VIEW_HEIGHT * aspect) / 2
    camera.top = VIEW_HEIGHT / 2
    camera.bottom = -VIEW_HEIGHT / 2
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  resize()
  window.addEventListener('resize', resize)

  // Read the ink and accent off the page, so the marks are correct in light
  // mode and dark mode without either being hard-coded here.
  const root = getComputedStyle(document.documentElement)
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const ink = resolveColor(
    root.getPropertyValue('--color-ink-strong').trim(),
    dark ? '#f7f3ec' : '#231d19',
  )
  const accent = resolveColor(
    root.getPropertyValue('--color-accent').trim(),
    dark ? '#e8845c' : '#c2512a',
  )

  const loader = new SVGLoader()
  const geometries: NonNullable<ReturnType<typeof geometryFromPath>>[] = []
  const materials: InstanceType<ThreeModule['MeshBasicMaterial']>[] = []

  type Drifter = {
    mesh: InstanceType<ThreeModule['Mesh']>
    material: InstanceType<ThreeModule['MeshBasicMaterial']>
    startAngle: number
    radius: number
    startScale: number
    spin: number
    delay: number
  }

  const drifters: Drifter[] = []

  techIcons.forEach((icon, i) => {
    const geometry = geometryFromPath(THREE, SVGLoader, loader, icon.path)
    if (!geometry) return
    geometries.push(geometry)

    // Every third mark takes the accent, so the swarm is not one flat tone.
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(i % 3 === 0 ? accent : ink),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    materials.push(material)

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    // Spread evenly around the ring, then jitter — no clumps, no visible grid.
    // The ring is sized off the longer axis, so on a wide monitor the marks
    // still start beyond the edge instead of popping in halfway across.
    const reach = Math.max(VIEW_HEIGHT * (window.innerWidth / window.innerHeight), VIEW_HEIGHT) / 2
    drifters.push({
      mesh,
      material,
      startAngle: (i / techIcons.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.7,
      radius: reach * (1.05 + Math.random() * 0.5),
      startScale: 0.62 + Math.random() * 0.38,
      spin: (Math.random() - 0.5) * 1.6,
      delay: (i / techIcons.length) * 0.3,
    })
  })

  const clock = new THREE.Clock()
  let frame = 0

  const tick = () => {
    frame = requestAnimationFrame(tick)
    const elapsed = clock.getElapsedTime()
    const overall = Math.min(elapsed / (DRIFT_MS / 1000), 1)
    if (bar) bar.style.scale = `${overall} 1`

    for (const d of drifters) {
      // Each mark runs its own clock, offset by its delay, so they arrive as
      // a wave rather than all at once.
      const raw = (elapsed / (DRIFT_MS / 1000) - d.delay) / (1 - d.delay)
      const t = ease(Math.min(Math.max(raw, 0), 1))

      // Spiral: the angle advances as the radius collapses, so the marks
      // curve into the logo instead of falling straight at it.
      const angle = d.startAngle + t * 1.15
      const radius = d.radius * (1 - t)
      d.mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
      d.mesh.scale.setScalar(d.startScale * (1 - t * 0.82))
      d.mesh.rotation.z = d.spin * t * Math.PI

      // Fade up out of nothing, then out again as it reaches the centre.
      const fadeIn = Math.min(t / 0.12, 1)
      const fadeOut = t > 0.8 ? 1 - (t - 0.8) / 0.2 : 1
      d.material.opacity = Math.max(fadeIn * fadeOut, 0)
    }

    renderer.render(scene, camera)
    if (overall >= 1) cancelAnimationFrame(frame)
  }
  tick()

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    geometries.forEach((g) => g.dispose())
    materials.forEach((m) => m.dispose())
    renderer.dispose()
  }
}

/**
 * The opening curtain: every technology mark on the site scatters across the
 * viewport and drifts slowly inward until it lands on the logo, which is the
 * only thing left when the curtain lifts.
 *
 * It is a real loading screen rather than a timed one — it holds until the
 * fonts and the hero portrait have actually arrived, so the page underneath is
 * finished the moment it is uncovered.
 *
 * three.js is imported dynamically on purpose. It outweighs the entire rest of
 * this site, and the curtain itself is plain CSS: the panel, the logo and the
 * progress rail all paint before WebGL has downloaded, and the swarm joins
 * whenever it arrives. Four independent escape hatches guarantee the curtain
 * always lifts — reduced motion skips the swarm, a failed import skips it, a
 * missing WebGL context skips it, and a hard ceiling lifts the curtain
 * regardless. Nobody is ever trapped behind this.
 */
export function Preloader({ onDone }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const [lifting, setLifting] = useState(false)
  const done = useRef(false)

  // --- the curtain lift, shared by every path out of here ---------------
  useEffect(() => {
    const finish = () => {
      if (done.current) return
      done.current = true
      setLifting(true)
      // Matches the fade on .preload; unmounting is the parent's job.
      window.setTimeout(onDone, 620)
    }

    const assetsReady = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        const img = new Image()
        img.onload = () => resolve()
        img.onerror = () => resolve()
        img.src = profile.photoPath
      }),
    ])

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const floor = reduced ? 0 : DRIFT_MS

    const timers = [
      window.setTimeout(() => void assetsReady.then(finish), floor),
      window.setTimeout(finish, HARD_CEILING_MS),
    ]

    return () => timers.forEach(window.clearTimeout)
  }, [onDone])

  // --- the swarm ---------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let teardown: (() => void) | undefined

    void (async () => {
      try {
        const [THREE, loaderModule] = await Promise.all([
          import('three'),
          import('three/addons/loaders/SVGLoader.js'),
        ])
        if (cancelled) return
        teardown = startSwarm(canvas, barRef.current, THREE, loaderModule.SVGLoader)
      } catch {
        // No three.js, no swarm. The curtain still lifts on its own timers.
      }
    })()

    return () => {
      cancelled = true
      teardown?.()
    }
  }, [])

  return (
    <div className="preload" data-lifting={lifting} role="status" aria-label="Loading">
      <canvas className="preload__canvas" ref={canvasRef} aria-hidden="true" />

      <div className="preload__centre" aria-hidden="true">
        <Logo className="preload__logo" />
      </div>

      <div className="preload__rail" aria-hidden="true">
        <span className="preload__bar" ref={barRef} />
      </div>

      <p className="sr-only">Loading the portfolio of {profile.name}</p>
    </div>
  )
}
