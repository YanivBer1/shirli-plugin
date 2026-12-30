// Reference adapter. Replace the import in a test copy to exercise the consuming repository.
const status = new Map([['נקבע', 'booked'], ['בוטל', 'cancelled'], ['הגיע', 'attended'], ['לא הגיע', 'no_show']]);
export async function collect(list, query) {
  const rows = [];
  let cursor;
  do {
    const page = await list({ ...query, cursor });
    for (const a of page.appointments) {
      const start = new Date(a.starts_at);
      const elapsed = (Date.parse(a.ends_at) - start.getTime()) / 60000;
      rows.push([start.toISOString(), elapsed, status.get(a.status), a.starts_at.slice(0, 10)]);
    }
    cursor = page.next_cursor;
  } while (cursor);
  return rows;
}
