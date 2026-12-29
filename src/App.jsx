import { useState } from 'react'
import ApplicationForm from './components/ApplicationForm'
import ApplicationList from './components/ApplicationList'
import StatsBar from './components/StatsBar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { SAMPLE_APPLICATIONS } from './constants'
import './App.css'

// App holds the whole list of applications and the active filter.
// It passes data down to the children and gives them functions to call back.
export default function App() {
  const [applications, setApplications] = useLocalStorage(
    'job-applications',
    SAMPLE_APPLICATIONS,
  )
  const [filter, setFilter] = useState('All')

  // Add a new application to the top of the list.
  function addApplication(company, role, status) {
    const newApplication = {
      id: crypto.randomUUID(),
      company,
      role,
      status,
      date: new Date().toISOString().slice(0, 10),
    }
    setApplications((current) => [newApplication, ...current])
  }

  // Remove one application by its id.
  function deleteApplication(id) {
    setApplications((current) => current.filter((item) => item.id !== id))
  }

  // Change the status of one application, keeping everything else the same.
  function updateStatus(id, status) {
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    )
  }

  // The list that is actually shown: everything, or only the chosen status.
  const visibleApplications =
    filter === 'All'
      ? applications
      : applications.filter((item) => item.status === filter)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Job Application Tracker</h1>
        <p>
          Every application you send, in one place, saved in your browser.
        </p>
      </header>

      <StatsBar applications={applications} />

      <ApplicationForm onAdd={addApplication} />

      <ApplicationList
        applications={visibleApplications}
        filter={filter}
        onFilterChange={setFilter}
        onDelete={deleteApplication}
        onStatusChange={updateStatus}
      />

      <footer className="app-footer">
        Built with React and Vite. Data stays in this browser (localStorage).
      </footer>
    </div>
  )
}
