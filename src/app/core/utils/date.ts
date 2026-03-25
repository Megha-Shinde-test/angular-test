export function getDateBucket(iso: string): 'today' | 'yesterday' | 'older' {
    const d = new Date(iso);
    const now = new Date();

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(startOfToday);
    startOfYesterday.setDate(startOfToday.getDate() - 1);

    if (d >= startOfToday) return 'today';
    if (d >= startOfYesterday && d < startOfToday) return 'yesterday';
    return 'older';
}