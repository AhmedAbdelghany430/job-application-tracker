import { STATUSES } from '../constants'

// Four small cards: how many applications are in each status.
export default function StatsBar({ applications }) {
  function countByStatus(status) {
    return applications.filter((item) => item.status === status).length
  }

  return (
    <section className="stats">
      <div className="stat-card">
        <span className="stat-number">{applications.length}</span>
        <span className="stat-label">Total</span>
      </div>

      {STATUSES.map((status) => (
        <div className={`stat-card status-${status.toLowerCase()}`} key={status}>
          <span className="stat-number">{countByStatus(status)}</span>
          <span className="stat-label">{status}</span>
        </div>
      ))}
    </section>
  )
}
