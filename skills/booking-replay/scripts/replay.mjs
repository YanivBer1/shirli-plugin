// Local contract for a consumer of Shirli list_appointments. Synthetic data only.
// Each expected row is [UTC start, elapsed minutes, canonical status, Israel start date].
import { isDeepStrictEqual } from 'node:util';

const row = (starts_at, ends_at, status = 'נקבע') =>
  ({ starts_at, ends_at, status, name: '', phone: '', service: '' });

const scenarios = [
  {
    name: 'inclusive date range and pagination',
    days: ['2025-07-01', '2025-07-02'],
    pages: [
      [row('2025-07-01T00:10+03:00', '2025-07-01T00:30+03:00')],
      [row('2025-07-02T23:50+03:00', '2025-07-03T00:20+03:00', 'הגיע')],
    ],
    expected: [
      ['2025-06-30T21:10:00.000Z', 20, 'booked', '2025-07-01'],
      ['2025-07-02T20:50:00.000Z', 30, 'attended', '2025-07-02'],
    ],
  },
  {
    name: 'spring clock change',
    days: ['2025-03-28', '2025-03-28'],
    pages: [[row('2025-03-28T01:50+02:00', '2025-03-28T03:20+03:00')]],
    expected: [['2025-03-27T23:50:00.000Z', 30, 'booked', '2025-03-28']],
  },
  {
    name: 'two occurrences of the same wall time',
    days: ['2025-10-26', '2025-10-26'],
    pages: [[row('2025-10-26T01:15+03:00', '2025-10-26T01:45+03:00'),
             row('2025-10-26T01:15+02:00', '2025-10-26T01:45+02:00')]],
    expected: [
      ['2025-10-25T22:15:00.000Z', 30, 'booked', '2025-10-26'],
      ['2025-10-25T23:15:00.000Z', 30, 'booked', '2025-10-26'],
    ],
  },
  {
    name: 'equal time slots and Hebrew outcomes',
    days: ['2025-12-01', '2025-12-01'],
    pages: [['נקבע', 'נקבע', 'בוטל', 'לא הגיע'].map(s =>
      row('2025-12-01T10:00+02:00', '2025-12-01T10:15+02:00', s))],
    expected: ['booked', 'booked', 'cancelled', 'no_show'].map(s =>
      ['2025-12-01T08:00:00.000Z', 15, s, '2025-12-01']),
  },
  { name: 'empty calendar', days: ['2025-01-02', '2025-01-02'], pages: [[]], expected: [] },
];

export const cases = scenarios.map(s => s.name);

export async function replay(name, adapter) {
  const scenario = scenarios.find(s => s.name === name);
  if (!scenario) throw new Error('Unknown replay case');
  const { days, pages, expected } = scenario;
  const query = { from_date: days[0], to_date: days[1], status: 'any' };
  let read = 0;
  let error = '';
  const list = async request => {
    const cursor = read ? 'fixture-page-' + read : null;
    if (error || read >= pages.length || request?.from_date !== query.from_date ||
        request.to_date !== query.to_date || request.status !== 'any' ||
        (request.cursor ?? null) !== cursor) {
      error = 'Check date bounds, status and opaque next_cursor propagation';
      throw new Error(error);
    }
    return {
      total: expected.length,
      appointments: structuredClone(pages[read++]),
      next_cursor: read < pages.length ? 'fixture-page-' + read : null,
    };
  };
  const actual = await adapter(list, { ...query });
  if (error) throw new Error(error);
  if (read !== pages.length) throw new Error('Stopped before the last page');
  if (!Array.isArray(actual) || actual.length !== expected.length)
    throw new Error('Unexpected row count. Check filtering, pagination and multiplicity.');
  const remaining = actual.slice();
  for (const target of expected) {
    const i = remaining.findIndex(r => isDeepStrictEqual(r, target));
    if (i < 0) throw new Error('Missing synthetic row ' + JSON.stringify(target));
    remaining.splice(i, 1);
  }
}
