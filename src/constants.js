// The four states an application can be in. The order is the order shown on screen.
export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected']

// A few example rows so the app is not empty on the first run.
// They live only in this file; the user can delete them from the UI.
export const SAMPLE_APPLICATIONS = [
  {
    id: 'sample-1',
    company: 'Vodafone Egypt',
    role: 'Junior Front-End Developer',
    status: 'Applied',
    date: '2026-12-20',
  },
  {
    id: 'sample-2',
    company: 'Yodawy',
    role: 'Associate QA Automation Tester',
    status: 'Interview',
    date: '2026-12-22',
  },
  {
    id: 'sample-3',
    company: 'Software Solutions',
    role: 'Junior Software Testing Engineer',
    status: 'Applied',
    date: '2026-12-27',
  },
]
