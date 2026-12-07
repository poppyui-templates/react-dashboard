import type { Ref } from 'react'
import { Icon } from '../atoms/Icon.tsx'
import { SearchField } from '../atoms/SearchField.tsx'
import type { Crumb } from '../types.ts'
import './Topbar.css'

const defaultCrumbs: Crumb[] = [
  { label: 'Home', href: import.meta.env.BASE_URL },
  { label: 'Dashboard' },
]

export function Topbar({
  title = 'Dashboard',
  crumbs = defaultCrumbs,
  onMenuToggle,
  menuButtonRef,
}: {
  title?: string
  crumbs?: Crumb[]
  onMenuToggle: () => void
  menuButtonRef?: Ref<HTMLButtonElement>
}) {
  return (
    <header className="topbar">
      <div className="topbar__lead">
        <button
          ref={menuButtonRef}
          type="button"
          className="btn btn-ghost btn-sm topbar__menu"
          aria-label="Open navigation"
          onClick={onMenuToggle}
        >
          <Icon name="menu" size="sm" />
        </button>

        <div className="topbar__titles">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((crumb, index) => {
                const last = index === crumbs.length - 1
                return (
                  <li key={crumb.label} aria-current={last ? 'page' : undefined}>
                    {!last && crumb.href ? (
                      <a href={crumb.href}>
                        {index === 0 ? <Icon name="home" size="xs" /> : null}
                        {crumb.label}
                      </a>
                    ) : (
                      crumb.label
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
          <h1 className="topbar__heading">{title}</h1>
        </div>
      </div>

      <div className="topbar__actions">
        <SearchField className="topbar__search" />

        <button type="button" className="btn btn-ghost btn-sm" aria-label="Account">
          <Icon name="circle-user" size="sm" />
        </button>
        <button type="button" className="btn btn-ghost btn-sm" aria-label="Settings">
          <Icon name="settings" size="sm" />
        </button>
        <button type="button" className="btn btn-ghost btn-sm" aria-label="Notifications">
          <Icon name="bell" size="sm" />
        </button>
      </div>
    </header>
  )
}
