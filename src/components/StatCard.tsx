import { Icon } from '../atoms/Icon.tsx'
import type { StatTone } from '../types.ts'
import './StatCard.css'

export function StatCard({
  title,
  value,
  hint = '',
  icon,
  tone = 'primary',
}: {
  title: string
  value: string
  hint?: string
  icon: string
  tone?: StatTone
}) {
  const hintClass = [
    'stat-desc',
    hint.startsWith('+') ? 'stat-desc--up' : '',
    hint.startsWith('-') ? 'stat-desc--down' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className="card stat-card" data-tone={tone}>
      <div className="stat-card__icon" aria-hidden="true">
        <Icon name={icon} size="xl" />
      </div>
      <div className="card-body stat-card__body">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
        {hint ? <p className={hintClass}>{hint}</p> : null}
      </div>
    </article>
  )
}
