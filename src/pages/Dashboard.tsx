import { useEffect, useRef, useState } from 'react'
import { Icon } from '../atoms/Icon.tsx'
import { ChartCard } from '../components/ChartCard.tsx'
import { OrdersOverview } from '../components/OrdersOverview.tsx'
import { ProjectsTable } from '../components/ProjectsTable.tsx'
import { Sidenav } from '../components/Sidenav.tsx'
import { StatCard } from '../components/StatCard.tsx'
import { Topbar } from '../components/Topbar.tsx'
import { accountItems, navItems, orders, projects, stats } from '../data.ts'
import './Dashboard.css'

export function DashboardPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileNavOpen) return

    closeButtonRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNavOpen(false)
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      menuButtonRef.current?.focus()
    }
  }, [mobileNavOpen])

  return (
    <>
      <div className="app-shell dashboard">
        <Sidenav
          className="dashboard__sidenav"
          brand="PoppyUI Dashboard"
          items={navItems}
          accountItems={accountItems}
        />

        <div className="dashboard__main">
          <Topbar
            title="Dashboard"
            menuButtonRef={menuButtonRef}
            onMenuToggle={() => setMobileNavOpen(true)}
          />

          <main className="dashboard__content">
            <section className="dashboard__stats" aria-label="Key metrics">
              {stats.map((stat) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  hint={stat.hint}
                  icon={stat.iconName}
                  tone={stat.tone}
                />
              ))}
            </section>

            <section className="dashboard__charts" aria-label="Charts">
              <ChartCard
                title="Website Views"
                subtitle="Last Campaign Performance"
                footer="campaign sent 2 days ago"
                updated="updated 4 min ago"
                kind="bar"
                tone="primary"
                labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']}
                values={[50, 20, 10, 22, 50, 10, 40]}
              />
              <ChartCard
                title="Daily Sales"
                subtitle="(+15%) increase in today sales."
                footer="updated 4 min ago"
                updated="updated 4 min ago"
                kind="line"
                tone="success"
                labels={['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                values={[50, 40, 300, 220, 500, 250, 400, 230, 500]}
              />
              <ChartCard
                title="Completed Tasks"
                subtitle="Last Campaign Performance"
                footer="just updated"
                updated="updated 4 min ago"
                kind="line"
                tone="neutral"
                labels={['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                values={[50, 40, 300, 220, 500, 250, 400, 230, 500]}
              />
            </section>

            <section className="dashboard__lower" aria-label="Projects and orders">
              <ProjectsTable rows={projects} />
              <OrdersOverview events={orders} />
            </section>
          </main>
        </div>
      </div>

      {mobileNavOpen ? (
        <div className="dashboard__scrim" onClick={() => setMobileNavOpen(false)}>
          <div
            className="dashboard__sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard__sheet-head" data-theme="dark">
              <strong>Menu</strong>
              <button
                ref={closeButtonRef}
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Close navigation"
                onClick={() => setMobileNavOpen(false)}
              >
                <Icon name="x" size="sm" />
              </button>
            </div>
            <Sidenav
              brand="PoppyUI Dashboard"
              items={navItems}
              accountItems={accountItems}
              overlay
            />
          </div>
        </div>
      ) : null}
    </>
  )
}
