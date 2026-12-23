import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize } from 'lucide-react'
import data from './data/presentationData'
import { useNavigation } from './hooks/useNavigation'
import { useSlideAnimation } from './hooks/useSlideAnimation'
import Slide from './slides'

const ids = data.order
  .filter((slide) => slide.visible && data[slide.id] !== undefined)
  .map((slide) => slide.id)
const pad = (n: number) => String(n).padStart(2, '0')

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen?.().catch(() => {})
}

export default function App() {
  const stage = useRef<HTMLElement>(null)
  const { index, go, step } = useNavigation(ids, stage)
  const still = useSlideAnimation(stage, index)
  const [menuOpen, setMenuOpen] = useState(false)
  const id = ids[index]

  useLayoutEffect(() => {
    history.replaceState(null, '', id ? `#${id}` : '')
    stage.current!.scrollTop = 0
    setMenuOpen(false)
  }, [id])

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [])

  return (
    <main>
      <section ref={stage} className={`stage ${id === 'overview' ? 'overview-stage' : ''}`}>
        {id ? (
          <div className={`inner ${id}`} key={id}>
            <Slide id={id} still={still} />
          </div>
        ) : (
          <div className="inner">
            <p>No visible slides configured.</p>
          </div>
        )}
      </section>

      {ids.length > 0 && (
        <nav className="dots" aria-label="Slides">
          {ids.map((slideId, n) => (
            <button
              key={slideId}
              aria-label={data[slideId]?.title ?? slideId}
              aria-current={n === index}
              onClick={() => go(n)}
            />
          ))}
        </nav>
      )}

      {ids.length > 0 && (
        <footer>
          <span aria-live="polite">
            {pad(index + 1)} / {pad(ids.length)}
          </span>
          <button aria-label="Previous slide" onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next slide" onClick={() => step(1)}>
            <ChevronRight />
          </button>
          <button aria-label="Slide overview" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <LayoutGrid />
          </button>
          <button aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
            <Maximize />
          </button>
        </footer>
      )}

      {menuOpen && (
        <div className="menu">
          {ids.map((slideId, n) => (
            <button
              key={slideId}
              onClick={() => {
                go(n)
                setMenuOpen(false)
              }}
            >
              {pad(n + 1)} {data[slideId]?.title ?? slideId}
            </button>
          ))}
        </div>
      )}
    </main>
  ) 
}
