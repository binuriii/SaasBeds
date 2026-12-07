// All dashboard names, figures and statuses are illustrative demo data.
export const heading = {
  title: 'Everything your hotel team needs',
  description: 'Employee records, attendance, leave and payroll in one connected HRM workspace.'
}

export const employees = {
  title: 'Employee profiles & departments',
  description: 'Profiles, documents and department details for every staff member, across all hotel departments.',
  filters: ['All staff', 'Departments', 'Documents'],
  departments: [
    { name: 'Front office', tone: 'green', count: 8 },
    { name: 'Housekeeping', tone: 'pink', count: 12 },
    { name: 'F&B', tone: 'blue', count: 10 },
    { name: 'Management', tone: 'lime', count: 3 },
    { name: 'Maintenance', tone: 'white', count: 4 }
  ],
  people: [
    { initials: 'AP', name: 'A. Perera', department: 'Front office', tone: 'green' },
    { initials: 'NS', name: 'N. Silva', department: 'Housekeeping', tone: 'pink' },
    { initials: 'KF', name: 'K. Fernando', department: 'F&B', tone: 'blue' },
    { initials: 'RJ', name: 'R. Jayasuriya', department: 'Maintenance', tone: 'white' },
    { initials: 'DM', name: 'D. Mendis', department: 'Management', tone: 'lime' },
    { initials: 'SP', name: 'S. Perera', department: 'Housekeeping', tone: 'pink' }
  ]
}

export const attendance = {
  title: 'Attendance, shifts & leave',
  description: 'Track clock-ins, shift times, on-duty counts and late arrivals. Review leave requests and approvals.',
  shifts: [
    { label: 'Morning shift', time: '08:00 – 16:00', onDuty: 15, scheduled: 17, tone: 'blue' },
    { label: 'Evening shift', time: '16:00 – 00:00', onDuty: 10, scheduled: 12, tone: 'pink' },
    { label: 'Night shift', time: '00:00 – 08:00', onDuty: 7, scheduled: 8, tone: 'green' }
  ],
  tags: ['Late arrivals: 2', 'On leave: 3']
}

export const payroll = {
  title: 'Payroll',
  description: 'Attendance, payroll processing and payslips in one month-end workflow.',
  steps: [
    { number: '01', label: 'Attendance', detail: 'Records reviewed', status: 'Done', tone: 'lime' },
    { number: '02', label: 'Payroll', detail: 'Monthly processing', status: 'In progress', tone: 'pink' },
    { number: '03', label: 'Payslips', detail: 'Generate payslips', status: 'Pending', tone: 'green' }
  ]
}

export const roles = {
  title: 'Roles & permissions',
  description: 'Control users and access for managers and administrators.',
  labels: ['Managers', 'Administrators', 'Assigned permissions']
}

export const reports = {
  title: 'HRM reports',
  description: 'Workforce and attendance reports for seasonal planning.',
  metrics: [{ label: 'On duty', value: 32 }, { label: 'Away', value: 5 }],
  week: [
    { label: 'Mon', duty: 24, away: 5 },
    { label: 'Tue', duty: 26, away: 4 },
    { label: 'Wed', duty: 23, away: 6 },
    { label: 'Thu', duty: 28, away: 3 },
    { label: 'Fri', duty: 30, away: 4 },
    { label: 'Sat', duty: 34, away: 3 },
    { label: 'Sun', duty: 32, away: 5 }
  ]
}