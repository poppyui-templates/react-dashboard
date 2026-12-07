import type { ProgressTone } from '../types.ts'
import './ProgressBar.css'

export function ProgressBar({
  value = 0,
  max = 100,
  label,
  tone = 'primary',
}: {
  value?: number
  max?: number
  label: string
  tone?: ProgressTone
}) {
  const toneClass = tone === 'primary' ? 'progress' : `progress progress-${tone}`

  return (
    <span className="progress-host">
      <progress className={toneClass} value={value} max={max} aria-label={label} />
    </span>
  )
}
