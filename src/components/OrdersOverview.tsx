import { Icon } from '../atoms/Icon.tsx'
import type { OrderEvent } from '../types.ts'
import './OrdersOverview.css'

export function OrdersOverview({
  title = 'Orders overview',
  caption = '24% this month',
  events,
}: {
  title?: string
  caption?: string
  events: OrderEvent[]
}) {
  return (
    <article className="card orders">
      <div className="card-body">
        <div className="orders__header">
          <h2 className="card-title">{title}</h2>
          <p className="orders__caption">
            <span className="badge badge-success">{caption}</span>
          </p>
        </div>

        <ul className="timeline timeline-vertical timeline-compact timeline-snap-icon orders__timeline">
          {events.map((event) => (
            <li key={`${event.title}-${event.time}`}>
              <div className="timeline-middle">
                <span className="orders__marker" data-tone={event.tone} aria-hidden="true">
                  <Icon name={event.icon} size="sm" />
                </span>
              </div>
              <div className="timeline-end">
                <p className="orders__event-title">{event.title}</p>
                <p className="orders__event-time">{event.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
