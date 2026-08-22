import { useEffect, useRef, useState } from 'react'

type Props = {
  roles: readonly string[]
}

const TYPE_MS = 65
const DELETE_MS = 32
const HOLD_MS = 1600
const GAP_MS = 320

/**
 * Types each role out, holds it, deletes it, then moves to the next — looping.
 *
 * The animated string is hidden from assistive technology, which would
 * otherwise announce every intermediate keystroke; the full list is exposed
 * once as static text instead. Under `prefers-reduced-motion` nothing animates
 * and the roles render as a plain list.
 */
export function RoleTyper({ roles }: Props) {
  const [text, setText] = useState(roles[0] ?? '')
  const [reduced, setReduced] = useState(true)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduced || roles.length === 0) return

    let index = 0
    let typed = 0
    let deleting = false
    let cancelled = false

    const tick = () => {
      if (cancelled) return
      const role = roles[index]

      if (!deleting) {
        typed += 1
        setText(role.slice(0, typed))
        if (typed === role.length) {
          deleting = true
          timer.current = window.setTimeout(tick, HOLD_MS)
          return
        }
        timer.current = window.setTimeout(tick, TYPE_MS)
        return
      }

      typed -= 1
      setText(role.slice(0, typed))
      if (typed === 0) {
        deleting = false
        index = (index + 1) % roles.length
        timer.current = window.setTimeout(tick, GAP_MS)
        return
      }
      timer.current = window.setTimeout(tick, DELETE_MS)
    }

    setText('')
    timer.current = window.setTimeout(tick, GAP_MS)

    return () => {
      cancelled = true
      window.clearTimeout(timer.current)
    }
  }, [reduced, roles])

  if (reduced) {
    return <p className="roles">{roles.join(' · ')}</p>
  }

  return (
    <p className="roles">
      <span aria-hidden="true">
        {text}
        <span className="roles__caret" />
      </span>
      <span className="sr-only">{roles.join(', ')}</span>
    </p>
  )
}
