import { useState } from 'react'
import { STATUSES } from '../constants'

// A controlled form: every input is tied to a piece of state,
// and the form only clears when the parent accepted the new application.
export default function ApplicationForm({ onAdd }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')

  function handleSubmit(event) {
    event.preventDefault()
    if (company.trim() === '' || role.trim() === '') return

    onAdd(company.trim(), role.trim(), status)
    setCompany('')
    setRole('')
    setStatus('Applied')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add an application</h2>

      <div className="form-row">
        <label>
          Company
          <input
            type="text"
            value={company}
            placeholder="e.g. Vodafone Egypt"
            onChange={(event) => setCompany(event.target.value)}
          />
        </label>

        <label>
          Role
          <input
            type="text"
            value={role}
            placeholder="e.g. Junior Front-End Developer"
            onChange={(event) => setRole(event.target.value)}
          />
        </label>

        <label>
          Status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="button-primary">
          Add
        </button>
      </div>
    </form>
  )
}
