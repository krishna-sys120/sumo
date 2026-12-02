/** Local-date helpers (kept local so a diary entry never jumps a timezone). */

export function isoDay(date = new Date()) {
  const y = date.getFullYear()
  const m = `${date.getMonth() + 1}`.padStart(2, '0')
  const d = `${date.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDay(iso) {
  if (!iso) return new Date()
  return new Date(`${iso}T12:00:00`)
}

export function formatDay(iso, options) {
  try {
    return parseDay(iso).toLocaleDateString(
      undefined,
      options || { weekday: 'short', day: 'numeric', month: 'short' },
    )
  } catch {
    return iso
  }
}

export function monthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
}

/** Six-week grid (Monday first) with leading/trailing blanks. */
export function monthGrid(year, month) {
  const first = new Date(year, month, 1)
  const offset = (first.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < 42; i += 1) {
    const dayNumber = i - offset + 1
    if (dayNumber < 1 || dayNumber > daysInMonth) {
      cells.push(null)
    } else {
      cells.push(isoDay(new Date(year, month, dayNumber)))
    }
  }
  return cells
}

export const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
