// The dashboard validates cron expressions with cronstrue, which accepts 7 for
// Sunday in the day-of-week field, but the backend parser (NCrontab) only
// accepts 0-6, so saving an expression with 7 fails server-side.
// Normalize 7 and ranges ending in 7 in the day-of-week segment before saving:
// a standalone 7 becomes 0, and N-7 becomes N-6,0 (5-7 Fri-Sun -> 5-6,0).
export function normalizeCronExpression(expression: string): string {
  const segments = expression.trim().split(/\s+/)
  if (segments.length !== 6) return expression
  segments[5] = segments[5]
    .split(',')
    .map((part) => {
      if (part === '7') return '0'
      const range = part.match(/^(\d+)-7$/)
      if (!range) return part
      const start = range[1]
      if (start === '7') return '0'
      if (start === '6') return '6,0'
      return `${start}-6,0`
    })
    .join(',')
  return segments.join(' ')
}
