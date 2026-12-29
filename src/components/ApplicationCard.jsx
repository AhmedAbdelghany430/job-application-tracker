import { STATUSES } from '../constants'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// The date is stored as "2026-12-20" (easy to sort). This turns it into
// "20 Dec 2026" for the screen. Splitting the string instead of using
// new Date(...) keeps the day exactly as saved, whatever the timezone.
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

// One row of the list: the company, the role, the date and a status picker.
export default function ApplicationCard({ application, onDelete, onStatusChange }) {
  return (
    <li className="card">
      <div className="card-main">
        <h3>{application.company}</h3>
        <p>{application.role}</p>
        <span className="card-date">Applied on {formatDate(application.date)}</span>
      </div>

      <div className="card-actions">
        <select
          className={`status-select status-${application.status.toLowerCase()}`}
          value={application.status}
          aria-label={`Status of ${application.company}`}
          onChange={(event) => onStatusChange(application.id, event.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="button-delete"
          onClick={() => onDelete(application.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
