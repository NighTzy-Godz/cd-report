import { Head, MetricCard, PairCards } from '../components/Common'
import data from '../data/presentationData'
import type { Heading, SlideId } from '../types'
import OverviewSlide from './OverviewSlide'
import ProjectsSlide from './ProjectsSlide'
import SupportSlide from './SupportSlide'
import ClosingSlide from './ClosingSlide'
import CoverSlide from './CoverSlide'
import TitleSlide from './TitleSlide'

function PairSection({ id, section }: { id: string; section: Heading & { items?: string[][] } }) {
  return (
    <>
      <Head {...section} />
      <div className={`grid ${id === 'overview' ? 'two' : id}`}>
        <PairCards items={section.items} />
      </div>
    </>
  )
}

export default function Slide({ id, still }: { id: SlideId; still: boolean }) {
  switch (id) {
    case 'cover':
      return data.cover ? <CoverSlide cover={data.cover} /> : null

    case 'opening':
      return data.opening ? (
        <TitleSlide {...data.opening} meta={data.opening.period} />
      ) : null

    case 'closing':
      return data.closing ? (
        <ClosingSlide closing={data.closing} />
      ) : null

    case 'conclusion':
      return data.conclusion ? (
        <TitleSlide
          title={data.conclusion.title}
          sub={data.conclusion.sub}
          meta={data.conclusion.message}
        />
      ) : null

    case 'projects':
      return data.projects ? <ProjectsSlide projects={data.projects} /> : null

    case 'support':
      return data.support ? <SupportSlide support={data.support} still={still} /> : null

    case 'overview':
      return data.overview ? <OverviewSlide overview={data.overview} /> : null

    case 'network':
      return data.network ? <PairSection id={id} section={data.network} /> : null

    case 'systems':
      return data.systems ? <PairSection id={id} section={data.systems} /> : null

    case 'numbers':
      return data.numbers ? (
        <>
          <Head {...data.numbers} />
          <div className="grid">
            {(data.numbers.items ?? []).map((metric, index) => (
              <MetricCard key={metric.label ?? index} {...metric} />
            ))}
          </div>
        </>
      ) : null

    case 'challenges':
      return data.challenges ? (
        <>
          <Head {...data.challenges} />
          {(data.challenges.items ?? []).map((item, index) => (
            <div className="split pair" key={item.challenge ?? index}>
              <div className="rv">
                {item.challenge && <h3>{item.challenge}</h3>}
                {item.impact && <p>{item.impact}</p>}
              </div>
              <div className="rv fix">
                {item.solution && <h3>{item.solution}</h3>}
                {item.outcome && <p>{item.outcome}</p>}
              </div>
            </div>
          ))}
        </>
      ) : null

    case 'roadmap':
      return data.roadmap ? (
        <>
          <Head {...data.roadmap} />
          <div className="upcoming-grid">
            {(data.roadmap.items ?? []).map((item, index) => (
              <article className="rv upcoming-card" key={item.title ?? index}>
                <span className="upcoming-number">{String(index + 1).padStart(2, '0')}</span>
                <i className="upcoming-accent" aria-hidden="true" />
                {item.title && <h2>{item.title}</h2>}
              </article>
            ))}
          </div>
        </>
      ) : null
  }
}
