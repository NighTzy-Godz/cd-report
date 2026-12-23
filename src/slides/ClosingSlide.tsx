import { Head } from '../components/Common'
import type { PresentationData } from '../types'

export default function ClosingSlide({
  closing,
}: {
  closing: NonNullable<PresentationData['closing']>
}) {
  return (
    <div className="thanks-content">
      <Head title={closing.title ?? 'Thank You'} sub={closing.sub} />
      {closing.translations && closing.translations.length > 0 && (
        <div className="thanks-grid" role="list" aria-label="Thank you in different languages">
          {closing.translations.map(({ language, phrase, lang, dir }) => (
            <div className="thanks-card rv" role="listitem" key={language}>
              <span className="thanks-language">{language}</span>
              <span className="thanks-phrase" lang={lang} dir={dir}>
                {phrase}
              </span>
            </div>
          ))}
        </div>
      )}
      {closing.message && <p className="thanks-message">{closing.message}</p>}
    </div>
  )
}
