export type EmploymentRecord = {
  id: string
  company: string
  start: string
  end: string | null
  designation: string
  description: string
  source: 'latest-cv' | 'user-confirmed'
}

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })

export const employmentHistory: EmploymentRecord[] = [
  { id: 'arethos-ventures', company: 'Arethos Ventures Pvt. Ltd.', start: '2025-11', end: null, designation: 'Senior Product & UI/UX Designer', description: 'Enterprise application interfaces and operational workflows.', source: 'user-confirmed' },
  { id: 'zero-it-solution', company: 'Zero IT Solution', start: '2023-11', end: '2024-12', designation: 'Product Designer / AI-Driven UI/UX Specialist', description: 'Responsive web experiences and reusable UI patterns.', source: 'latest-cv' },
  { id: 'fortec-web-solution', company: 'Fortec Web Solution', start: '2022-12', end: '2023-11', designation: 'Senior UI/UX Designer & Frontend Developer', description: 'Website layouts, interface improvements and responsive delivery.', source: 'latest-cv' },
  { id: 'crishion-solution', company: 'Crishion Solution', start: '2020-11', end: '2021-11', designation: 'Web Designer / Frontend Developer', description: 'Website design with attention to usability and frontend handoff.', source: 'latest-cv' },
  { id: 'baseline-it-development', company: 'Baseline IT Development', start: '2017-11', end: '2020-11', designation: 'UI/UX Designer & Web Developer', description: 'Foundational experience in websites, responsive layouts and production-ready interfaces.', source: 'latest-cv' },
]

const toDate = (value: string) => {
  const [year, month] = value.split('-').map(Number)
  return new Date(year, month - 1, 1)
}

export const formatEmploymentDate = (value: string | null) => value ? monthFormatter.format(toDate(value)) : 'Present'
export const formatEmploymentRange = (job: EmploymentRecord) => `${formatEmploymentDate(job.start)} – ${formatEmploymentDate(job.end)}`

export const getProfessionalExperienceYears = (now = new Date()) => {
  const earliestStart = toDate(employmentHistory[employmentHistory.length - 1].start)
  const months = Math.max(0, (now.getFullYear() - earliestStart.getFullYear()) * 12 + now.getMonth() - earliestStart.getMonth())
  return Math.floor(months / 12)
}

export const professionalExperienceLabel = (now = new Date()) => `${getProfessionalExperienceYears(now)}+`
