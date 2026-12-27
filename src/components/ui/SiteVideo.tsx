import { useEffect, useRef, useState } from 'react'

type Props = {
  /** File stem in public/work: `<id>.mp4` and `<id>-poster.webp`. */
  id: string
  name: string
  /** Shown in the address bar. */
  address: string
}

/**
 * A recording of the real website being scrolled top to bottom, in a browser
 * frame. It downloads and plays only while on screen, and never starts by
 * itself under reduced motion. A visitor's own pause is respected.
 */
export function SiteVideo({ id, name, address }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)
  const base = `${import.meta.env.BASE_URL}work/${id}`

  useEffect(() => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!pausedByUser.current) video.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <figure className="sitevideo">
      <div className="sitevideo__bar">
        <span className="sitevideo__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sitevideo__address">{address}</span>
        <button
          className="sitevideo__toggle"
          type="button"
          onClick={toggle}
          aria-label={`${playing ? 'Pause' : 'Play'} the ${name} website video`}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <video
        ref={ref}
        className="sitevideo__video"
        src={`${base}.mp4`}
        poster={`${base}-poster.webp`}
        width={1280}
        height={800}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`The ${name} website, scrolled from top to bottom`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </figure>
  )
}
