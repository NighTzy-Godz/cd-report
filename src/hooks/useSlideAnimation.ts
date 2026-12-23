import { useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useSlideAnimation(stage: React.RefObject<HTMLElement>, index: number) {
  const [still, setStill] = useState(query.matches)

  useEffect(() => {
    const update = () => setStill(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    if (still) return

    const context = gsap.context(() => {
      const animate = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
        const elements = stage.current!.querySelectorAll(selector)
        if (elements.length) gsap.fromTo(elements, from, to)
      }

      animate('.rv', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 })
      animate('.ln', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power4.inOut' })
      animate('.sun', { yPercent: 25, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.8 })

      stage.current!.querySelectorAll('[data-count]').forEach((element) => {
        gsap.from(element, { textContent: 0, duration: 1.2, snap: { textContent: 1 } })
      })
    }, stage)

    return () => context.revert()
  }, [index, still, stage])

  return still
}
