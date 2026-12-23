interface Props {
  title?: string
  sub?: string
  meta?: string
}

export default function TitleSlide({ title, sub, meta }: Props) {
  return (
    <>
      <div className="scene" aria-hidden="true">
        <div className="sun" />
        <div className="hill" />
        <div className="gate" />
      </div>
      <div className="hero">
        {title && <h1 className="rv">{title}</h1>}
        {title && <i className="ln" />}
        {sub && <p className="rv sub">{sub}</p>}
        {meta && <p className="rv meta">{meta}</p>}
      </div>
    </>
  )
}
