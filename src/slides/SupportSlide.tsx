import type { ReactElement } from 'react'
import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Head, MetricCard } from '../components/Common'
import type { ChartPoint, SupportData } from '../types'

interface FigureProps {
  title: string
  points: ChartPoint[]
  children: ReactElement
}

function Figure({ title, points, children }: FigureProps) {
  const summary = points.map((point) => `${point.name ?? ''} ${point.v ?? ''}`).join(', ')

  return (
    <figure className="rv">
      <figcaption>{title}</figcaption>
      <div aria-hidden="true">
        <ResponsiveContainer height="100%">{children}</ResponsiveContainer>
      </div>
      <p className="sr-only">
        {title}: {summary}
      </p>
    </figure>
  )
}

export default function SupportSlide({ support, still }: { support: SupportData; still: boolean }) {
  return (
    <>
      <Head {...support} />
      {support.note && <p className="meta">{support.note}</p>}
      <div className="grid">
        {support.categories && support.categories.length > 0 && (
          <Figure title="Tickets by category" points={support.categories}>
            <BarChart data={support.categories} margin={{top: 20}}>
              <XAxis dataKey="name" stroke="#a3a3a3" />
              <YAxis stroke="#a3a3a3" width={50} />
             
              <Bar dataKey="v" fill="#C8102E" isAnimationActive={!still}>
                <LabelList dataKey="v" position="top" fill="#F5F1E8" fontSize={14} />
              </Bar>
            </BarChart>
          </Figure>
        )}



        {(support.stats ?? []).map((metric, index) => (
          <MetricCard key={metric.label ?? index} {...metric} />
        ))}
      </div>
    </>
  )
}
