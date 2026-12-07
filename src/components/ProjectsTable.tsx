import { ProgressBar } from '../atoms/ProgressBar.tsx'
import { UserAvatar } from '../atoms/UserAvatar.tsx'
import type { ProjectRow } from '../types.ts'
import './ProjectsTable.css'

export function ProjectsTable({
  title = 'Projects',
  caption = '30 done this month',
  rows,
}: {
  title?: string
  caption?: string
  rows: ProjectRow[]
}) {
  return (
    <article className="card projects">
      <div className="card-body projects__header">
        <div>
          <h2 className="card-title">{title}</h2>
          <p className="projects__caption">
            <span className="badge badge-success">{caption}</span>
          </p>
        </div>
      </div>

      <div className="table-wrap" role="region" aria-label="Projects" tabIndex={0}>
        <table className="table table-hover projects__table">
          <thead>
            <tr>
              <th scope="col">Companies</th>
              <th scope="col">Members</th>
              <th scope="col">Budget</th>
              <th scope="col">Completion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.company}>
                <td>
                  <div className="projects__company">
                    <span className="projects__logo" data-tone={row.logoTone} aria-hidden="true">
                      {row.logo}
                    </span>
                    <span>{row.company}</span>
                  </div>
                </td>
                <td>
                  <div className="avatar-group" role="group" aria-label={`${row.company} members`}>
                    {row.members.map((member) => (
                      <UserAvatar
                        key={member.label}
                        initials={member.initials}
                        label={member.label}
                        size="sm"
                      />
                    ))}
                  </div>
                </td>
                <td>{row.budget}</td>
                <td>
                  <div className="projects__completion">
                    <span>{row.completion}%</span>
                    <ProgressBar
                      value={row.completion}
                      tone={row.progressTone}
                      label={`${row.company} completion ${row.completion}%`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  )
}
