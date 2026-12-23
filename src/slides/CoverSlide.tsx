import type { PresentationData } from '../types'

export default function CoverSlide({
  cover,
}: {
  cover: NonNullable<PresentationData['cover']>
}) {
  return (
    <div className="cover-slide">
      <div className="cover-photo">
        {cover.image ? (
          <img src={cover.image} alt={`${cover.department ?? 'Department'} team`} />
        ) : (
          <span>Department photo placeholder</span>
        )}
      </div>
      <div className="cover-copy">
        {cover.department && <p className="cover-kicker">{cover.department}</p>}
        {cover.title && <h1 className="cover-title">{cover.title}</h1>}
        <i className="cover-rule" />
        {cover.team && <p className="cover-team">{cover.team}</p>}
        {cover.period && <p className="cover-period">{cover.period}</p>}
      </div>
    </div>
  )
}
