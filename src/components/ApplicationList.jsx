import ApplicationCard from './ApplicationCard'
import { STATUSES } from '../constants'

// The filter buttons plus the list itself.
// If the filter hides everything, the app says so instead of showing a blank area.
export default function ApplicationList({
  applications,
  filter,
  onFilterChange,
  onDelete,
  onStatusChange,
}) {
  const filters = ['All', ...STATUSES]

  return (
    <section className="list-section">
      <div className="filters">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            className={option === filter ? 'filter active' : 'filter'}
            onClick={() => onFilterChange(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {applications.length === 0 ? (
        <p className="empty">
          Nothing here yet. Add an application above, or pick another filter.
        </p>
      ) : (
        <ul className="application-list">
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
