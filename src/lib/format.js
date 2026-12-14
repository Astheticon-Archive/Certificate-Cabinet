const monthYearFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatMonthYear(isoMonth) {
  const [year, month] = isoMonth.split('-').map(Number)
  return monthYearFormatter.format(new Date(Date.UTC(year, month - 1, 1)))
}

