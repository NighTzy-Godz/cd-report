import data from '../data/presentationData'
import type { Heading, Metric } from '../types'

export function Head({ title, sub }: Heading) {
  if (!title && !sub) return null

  return (
    <header>
      {title && <h1 className="rv">{title}</h1>}
      {title && <i className="ln" />}
      {sub && <p className="rv sub">{sub}</p>}
    </header>
  )
}

export function MetricCard({ label, value }: Metric) {
  return (
    <div className="rv card">
      <b data-count={typeof value === 'number' ? value : undefined}>{value ?? '—'}</b>
      {label && <span>{label}</span>}
      {value === null && data.missing && <small>{data.missing}</small>}
    </div>
  )
}

export function PairCards({ items = [] }: { items?: string[][] }) {
  return (
    <>
      {items.map(([name, detail]) => (
        <div className="rv card" key={name}>
          <h3>{name}</h3>
          {detail && <p>{detail}</p>}
        </div>
      ))}
    </>
  )
}
