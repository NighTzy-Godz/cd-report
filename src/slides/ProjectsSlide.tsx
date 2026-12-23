import { useState } from 'react'
import { Head } from '../components/Common'
import type { PresentationData } from '../types'

export default function ProjectsSlide({ projects }: { projects: NonNullable<PresentationData['projects']> }) {
  const [active, setActive] = useState(0)
  const items = projects.items ?? []
  const project = items[active]

  if (!project) {
    return (
      <>
        <Head {...projects} />
        <p>No project items configured.</p>
      </>
    )
  }

  const details = [project.category, project.status, project.date].filter(Boolean).join(' / ')

  return (
    <>
      <Head {...projects} />
      <div className="split">
        <div className="rv photo">
          {project.image ? (
            <img src={project.image} alt={project.title ?? 'Project'} loading="lazy" />
          ) : (
            <span>Image slot: set "image" in the data file</span>
          )}
        </div>

        <div className="rv">
          <div className="tabs">
            {items.map((item, index) => (
              <button key={index} aria-pressed={index === active} onClick={() => setActive(index)}>
                {item.title ?? `Project ${index + 1}`}
              </button>
            ))}
          </div>

          <div aria-live="polite">
            {project.title && <h2>{project.title}</h2>}
            {details && <p className="meta">{details}</p>}
            {project.description && <p>{project.description}</p>}
            {project.highlights && project.highlights.length > 0 && (
              <ul>
                {project.highlights.map((highlight, index) => (
                  <li key={`${highlight}-${index}`}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
