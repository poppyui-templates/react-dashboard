import { NavLink } from 'react-router'
import { Icon } from '../atoms/Icon.tsx'
import type { NavItem } from '../types.ts'
import './Sidenav.css'

export function Sidenav({
  brand = 'PoppyUI Dashboard',
  items,
  accountItems = [],
  overlay = false,
  className,
}: {
  brand?: string
  items: NavItem[]
  accountItems?: NavItem[]
  overlay?: boolean
  className?: string
}) {
  const hostClass = ['sidenav-host', overlay ? 'is-overlay' : '', className].filter(Boolean).join(' ')

  return (
    <div className={hostClass}>
      <aside className="sidenav" data-theme="dark" aria-label="Main navigation">
        <div className="sidenav__brand">
          <span className="sidenav__mark" aria-hidden="true">
            <Icon name="sparkles" size="sm" />
          </span>
          <span className="sidenav__title">{brand}</span>
        </div>

        <nav className="sidenav__nav">
          <ul className="menu">
            {items.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end>
                  <Icon name={item.icon} size="sm" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {accountItems.length > 0 ? (
            <>
              <p className="menu-title sidenav__section">Account pages</p>
              <ul className="menu">
                {accountItems.map((item) => (
                  <li key={item.path}>
                    <NavLink to={item.path} end>
                      <Icon name={item.icon} size="sm" />
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </nav>

        <div className="sidenav__footer">
          <a
            className="btn sidenav__cta btn-block"
            href="https://poppyui.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore PoppyUI
          </a>
        </div>
      </aside>
    </div>
  )
}
