import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Everything that moves with the scroll or the pointer, started once the
 * curtain lifts. The playbook of the Awwwards freelance-portfolio winners:
 * inertial scrolling, a poster name that travels as you leave the fold,
 * headings raised letter by letter, velocity-driven marquees, masked image
 * reveals, a scroll meter, a cursor follower, magnetic buttons and scrambled
 * nav links. Returns a cleanup. Does nothing under reduced motion.
 */
export function initMotion(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const cleanups: Array<() => void> = []
  document.documentElement.classList.add('has-motion')
  cleanups.push(() => document.documentElement.classList.remove('has-motion'))
  const ctx = gsap.context(() => {})

  /* ---- 1. Inertial scroll, kept in step with ScrollTrigger ---- */
  const lenis = new Lenis({ duration: 1.15, anchors: { offset: -64 } })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  cleanups.push(() => {
    gsap.ticker.remove(raf)
    lenis.destroy()
  })

  ctx.add(() => {
    /* ---- 2. Poster name slides off sideways and lifts as you leave the fold ---- */
    gsap.to('.poster', {
      xPercent: -18,
      yPercent: -30,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero__text', {
      yPercent: -14,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom top', scrub: true },
    })

    /* ---- 3. Headings rise letter by letter out of their own masks ---- */
    gsap.utils.toArray<HTMLElement>('.split').forEach((el) => {
      gsap.from(el.querySelectorAll('.split__char'), {
        yPercent: 115,
        rotate: 6,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.022,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    /* ---- 4. Lists and paragraphs drift up in sequence ---- */
    gsap.utils
      .toArray<HTMLElement>('.service, .channels__row, .sechead__lede')
      .forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })

    /* ---- 5. Media opens from a smaller window as it scrolls into view ---- */
    gsap.utils.toArray<HTMLElement>('.contact__figure, .sitevideo').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(14% 12% 14% 12% round 12px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: true },
        },
      )
    })

    /* Product phones rise and straighten into place (a clip would cut their shadow). */
    gsap.utils.toArray<HTMLElement>('.phone').forEach((el) => {
      gsap.from(el, {
        yPercent: 12,
        rotate: 3,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 40%', scrub: true },
      })
    })

    /* ---- 6. Marquees: always moving, faster and reversible with scroll velocity ---- */
    gsap.utils.toArray<HTMLElement>('.marquee').forEach((band) => {
      const track = band.querySelector('.marquee__track')
      if (!track) return
      const dir = band.dataset.reverse ? 1 : -1
      const loop = gsap.fromTo(
        track,
        { xPercent: dir === -1 ? 0 : -50 },
        { xPercent: dir === -1 ? -50 : 0, duration: 28, ease: 'none', repeat: -1 },
      )
      const skew = gsap.quickTo(band, 'skewX', { duration: 0.6, ease: 'power3.out' })
      ScrollTrigger.create({
        trigger: band,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          gsap.to(loop, { timeScale: (1 + Math.min(Math.abs(v) / 300, 6)) * self.direction, duration: 0.3, overwrite: true })
          skew(gsap.utils.clamp(-8, 8, v / -250))
        },
        onLeave: () => gsap.to(loop, { timeScale: 1, duration: 0.5 }),
      })
    })

    /* ---- 7. Scroll meter: percentage counter and a hairline across the top ---- */
    const meter = document.querySelector<HTMLElement>('.meter__value')
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const p = Math.round(self.progress * 100)
        if (meter) meter.textContent = String(p).padStart(3, '0')
        document.documentElement.style.setProperty('--scroll', String(self.progress))
      },
    })
  })
  cleanups.push(() => ctx.revert())

  /* ---- Pointer effects: only where there is a real mouse ---- */
  if (fine()) {
    /* 8. Cursor follower that grows over links and labels case studies */
    const ring = document.querySelector<HTMLElement>('.cursor')
    const label = document.querySelector<HTMLElement>('.cursor__label')
    if (ring) {
      const x = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
      const y = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })
      let px = -100
      let py = -100
      /* Re-read what sits under the pointer: on move, and on scroll, since
         scrolling changes the element under a still mouse. */
      const sense = () => {
        if (px < 0) return // the mouse has not moved yet
        const target = document.elementFromPoint(px, py)
        const view = target?.closest('.product__visual')
        const link = target?.closest('a, button, .chip')
        ring.dataset.state = view ? 'view' : link ? 'link' : ''
        if (label) label.textContent = view ? 'Explore' : ''
      }
      const move = (e: PointerEvent) => {
        px = e.clientX
        py = e.clientY
        x(px)
        y(py)
        sense()
      }
      window.addEventListener('scroll', sense, { passive: true })
      const leave = () => (ring.dataset.state = 'hidden')
      window.addEventListener('pointermove', move)
      document.addEventListener('pointerleave', leave)
      document.documentElement.classList.add('has-cursor')
      cleanups.push(() => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('scroll', sense)
        document.removeEventListener('pointerleave', leave)
        document.documentElement.classList.remove('has-cursor')
      })
    }

    /* 9. Magnetic buttons */
    document.querySelectorAll<HTMLElement>('.chip').forEach((chip) => {
      const mx = gsap.quickTo(chip, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      const my = gsap.quickTo(chip, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      const onMove = (e: PointerEvent) => {
        const r = chip.getBoundingClientRect()
        mx((e.clientX - (r.left + r.width / 2)) * 0.35)
        my((e.clientY - (r.top + r.height / 2)) * 0.45)
      }
      const onLeave = () => {
        mx(0)
        my(0)
      }
      chip.addEventListener('pointermove', onMove)
      chip.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        chip.removeEventListener('pointermove', onMove)
        chip.removeEventListener('pointerleave', onLeave)
        gsap.set(chip, { clearProps: 'transform' })
      })
    })

    /* 10. Nav links scramble and resolve on hover. Edits the existing text
       node in place so React's reference to it stays valid. */
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/'
    document.querySelectorAll<HTMLElement>('.railnav__link').forEach((link) => {
      const node = link.firstChild
      if (!node || node.nodeType !== Node.TEXT_NODE) return
      const original = node.nodeValue ?? ''
      let frame = 0
      const run = () => {
        cancelAnimationFrame(frame)
        let tick = 0
        const step = () => {
          tick += 1
          const settled = Math.floor(tick / 2)
          node.nodeValue = [...original]
            .map((ch, i) => (i < settled || ch === ' ' ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
            .join('')
          if (settled < original.length) frame = requestAnimationFrame(step)
          else node.nodeValue = original
        }
        step()
      }
      link.addEventListener('pointerenter', run)
      cleanups.push(() => {
        cancelAnimationFrame(frame)
        node.nodeValue = original
        link.removeEventListener('pointerenter', run)
      })
    })
  }

  /* Fonts and images change heights after start; measure again once settled. */
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)
  cleanups.push(() => window.removeEventListener('load', refresh))

  return () => cleanups.reverse().forEach((fn) => fn())
}
