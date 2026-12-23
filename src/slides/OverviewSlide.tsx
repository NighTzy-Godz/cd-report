import { Head, PairCards } from '../components/Common'
import { useState } from 'react'
import type { PresentationData, TeamMember } from '../types'

function TeamMemberCard({ member }: { member: TeamMember }) {
  const [revealed, setRevealed] = useState(false)
  const tag = member.tag ?? (member.newMember ? 'New Members' : undefined)

  if (!member.tag) {
    return (
      <article className="team-member rv" role="listitem">
        <div className="team-static-card">
          <div className="team-photo">
            {member.image ? (
              <img src={member.image} alt={member.name ?? 'Team member'} loading="lazy" />
            ) : (
              <span>Image placeholder</span>
            )}
          </div>
          {member.name && <span className="team-flip-name">{member.name}</span>}
          {tag && <span className="team-badge">{tag}</span>}
        </div>
      </article>
    )
  }

  return (
    <div className="team-member rv" role="listitem">
      <button
        type="button"
        className={`team-flip${revealed ? ' revealed' : ''}`}
        aria-label={revealed ? `Hide ${member.name ?? 'team member'} details` : `Reveal ${tag} team member`}
        aria-pressed={revealed}
        onClick={() => setRevealed((value) => !value)}
      >
        <span className="team-flip-inner">
          <span className="team-face team-front" aria-hidden={revealed}>
            <span className="team-front-mark">?</span>
          </span>
          <span className="team-face team-back" aria-hidden={!revealed}>
            <span className="team-photo">
              {member.image ? (
                <img src={member.image} alt="" loading="lazy" />
              ) : (
                <span>Image placeholder</span>
              )}
            </span>
            {member.name && <span className="team-flip-name">{member.name}</span>}
            <span className="team-badge">{tag}</span>
          </span>
        </span>
      </button>
    </div>
  )
}

export default function OverviewSlide({
  overview,
}: {
  overview: NonNullable<PresentationData['overview']>
}) {
  return (
    <>
      <Head {...overview} />
      {overview.team && overview.team.length > 0 && (
        <div className="team-grid" role="list" aria-label="Team members">
          {overview.team.map((member, index) => (
            <TeamMemberCard key={member.name ?? index} member={member} />
          ))}
        </div>
      )}
      {overview.items && overview.items.length > 0 && (
        <div className="grid two">
          <PairCards items={overview.items} />
        </div>
      )}
    </>
  )
}
