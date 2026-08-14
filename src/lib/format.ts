export function formatKeepDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatKeepTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

export function formatMonthYear(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export function timelineGroupTitle(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysSinceMonday = (now.getDay() + 6) % 7;
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfToday.getDate() - daysSinceMonday);

  if (date >= startOfToday) return 'Today';
  if (date >= startOfWeek) return 'This Week';
  return formatMonthYear(iso);
}
