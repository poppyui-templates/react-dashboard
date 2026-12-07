import { useMemo } from 'react'
import { Icon } from '../atoms/Icon.tsx'
import type { ChartKind, ChartTone } from '../types.ts'
import './ChartCard.css'

export function ChartCard({
  title,
  subtitle = '',
  footer = '',
  updated = '',
  kind = 'bar',
  tone = 'primary',
  labels,
  values,
}: {
  title: string
  subtitle?: string
  footer?: string
  updated?: string
  kind?: ChartKind
  tone?: ChartTone
  labels: string[]
  values: number[]
}) {
  const max = useMemo(() => Math.max(...values, 1), [values])

  const bars = useMemo(
    () =>
      values.map((value, index) => ({
        label: labels[index] ?? '',
        value,
        height: `${Math.round((value / max) * 100)}%`,
      })),
    [labels, max, values],
  )

  const linePoints = useMemo(() => {
    if (!values.length) return ''
    const step = values.length === 1 ? 0 : 100 / (values.length - 1)
    return values
      .map((value, index) => {
        const x = index * step
        const y = 100 - (value / max) * 86 - 7
        return `${x},${y}`
      })
      .join(' ')
  }, [max, values])

  const areaPoints = useMemo(() => {
    if (!values.length) return ''
    return `0,100 ${linePoints} 100,100`
  }, [linePoints, values.length])

  return (
    <article className="card chart-card" data-tone={tone}>
      <div className="chart-card__panel" aria-hidden="true">
        {kind === 'bar' ? (
          <div className="chart-card__bars">
            {bars.map((bar, index) => (
              <div className="chart-card__bar-col" key={`${bar.label}-${index}`}>
                <span className="chart-card__bar" style={{ blockSize: bar.height }} />
                <span className="chart-card__tick">{bar.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <svg className="chart-card__svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polygon points={areaPoints} className="chart-card__area" />
              <polyline points={linePoints} className="chart-card__line" />
            </svg>
            <div className="chart-card__axis">
              {labels.map((label, index) => (
                <span key={`${label}-${index}`}>{label}</span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card-body chart-card__body">
        <h2 className="card-title">{title}</h2>
        {subtitle ? <p className="chart-card__subtitle">{subtitle}</p> : null}
        <div className="chart-card__meta">
          {footer ? <span>{footer}</span> : null}
          {updated ? (
            <span className="chart-card__updated">
              <Icon name="clock" size="md" />
              {updated}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
