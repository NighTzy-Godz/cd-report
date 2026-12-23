import { useCallback, useEffect, useState } from 'react'

export function useNavigation(ids: string[], stage: React.RefObject<HTMLElement>) {
  const last = Math.max(0, ids.length - 1)
  const fromHash = useCallback(() => Math.max(0, ids.indexOf(location.hash.slice(1))), [ids])
  const [index, setIndex] = useState(fromHash)
  const clamp = useCallback((n: number) => Math.min(last, Math.max(0, n)), [last])
  const go = useCallback((n: number) => setIndex(clamp(n)), [clamp])
  const step = useCallback((d: number) => setIndex((i) => clamp(i + d)), [clamp])

  useEffect(() => {
    let lastWheel = 0
    let lastMove = 0
    let touch: Touch | undefined

    // Only change slides once the current one is scrolled to its edge
    const atEdge = (direction: number) => {
      const el = stage.current!
      return direction > 0
        ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
        : el.scrollTop <= 0
    }

    // One move per gesture, so trackpad momentum cannot skip slides
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 15) return
      const now = Date.now()
      const newGesture = now - lastWheel > 180
      lastWheel = now
      const direction = Math.sign(e.deltaY)
      if (newGesture && now - lastMove > 600 && atEdge(direction)) {
        lastMove = now
        step(direction)
      }
    }

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (target.closest('input, textarea, select, [contenteditable]')) return
      if (e.key === ' ' && target.closest('button')) return

      const forward = ['ArrowDown', 'ArrowRight', 'PageDown', ' ']
      const back = ['ArrowUp', 'ArrowLeft', 'PageUp']

      if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(last)
      else if (forward.includes(e.key)) step(1)
      else if (back.includes(e.key)) step(-1)
      else return

      e.preventDefault()
    }

    const onTouchStart = (e: TouchEvent) => {
      touch = e.touches[0]
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (!touch) return
      const x = e.changedTouches[0].clientX - touch.clientX
      const y = e.changedTouches[0].clientY - touch.clientY
      if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.5) step(x < 0 ? 1 : -1)
    }

    const onHash = () => go(fromHash())

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('hashchange', onHash)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('hashchange', onHash)
    }
  }, [go, step, last, fromHash, stage])

  return { index, go, step }
}
