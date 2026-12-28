// DEMONSTRATION RECORDS. None of these are real reports about real places.
import { classifyByRules } from './classify.ts'
import type { Category, Issue, IssueStatus } from './types.ts'

/** Where the demo map is centred. Change this to your own city. */
export const MAP_CENTER: [number, number] = [12.9716, 77.5946]

// title, description, category, block, lat offset, lng offset, days ago, status, reports
type Row = [string, string, Category, string, number, number, number, IssueStatus, number]
const rows: Row[] = [
  ['Open manhole on a walking route', 'An open manhole is uncovered beside the footpath near the school gate.', 'drainage', 'Block A', 0.004, -0.006, 0.2, 'pending', 7],
  ['Streetlights out along a lane', 'Three street light posts are not working and the lane is dark after sunset.', 'lighting', 'Block B', -0.008, 0.004, 1, 'review', 12],
  ['Water pipe burst', 'A water pipe has burst and water is running across the road.', 'water', 'Block C', 0.011, 0.009, 1.5, 'progress', 23],
  ['Garbage pile not collected', 'Garbage has been dumping at this corner and the smell is strong.', 'waste', 'Block D', -0.003, -0.012, 2, 'pending', 9],
  ['Deep pothole at a junction', 'A deep pothole makes two wheelers swerve into traffic.', 'road', 'Block E', 0.007, 0.016, 3, 'progress', 31],
  ['Exposed wire on a pole', 'An exposed wire is sparking on the pole next to the bus stop.', 'electricity', 'Block F', -0.012, -0.003, 3.5, 'review', 5],
  ['Waterlogging after rain', 'The underpass floods and stays blocked for hours after rain.', 'drainage', 'Block G', 0.015, -0.011, 4, 'pending', 44],
  ['Broken footpath slabs', 'Footpath slabs are broken outside the clinic.', 'road', 'Block A', 0.002, -0.009, 5, 'resolved', 6],
  ['Power outage every evening', 'Electricity outage in the evenings for the whole street.', 'electricity', 'Block H', -0.016, 0.012, 6, 'progress', 18],
  ['Overflowing public bin', 'The bin is overflowing next to the market.', 'waste', 'Block C', 0.009, 0.006, 7, 'resolved', 4],
  ['Low water pressure', 'Tap water barely reaches the upper floors in the morning.', 'water', 'Block I', -0.006, 0.019, 8, 'pending', 14],
  ['Stray cattle on the main road', 'Stray cattle on the road create a danger for traffic at night.', 'safety', 'Block J', 0.018, 0.003, 9, 'review', 11],
  ['Damaged bus shelter', 'The shelter roof is loose and leans towards the queue.', 'other', 'Block B', -0.009, 0.007, 10, 'pending', 3],
  ['Blocked storm drain', 'The drain is blocked with silt and plastic.', 'drainage', 'Block D', -0.001, -0.015, 11, 'resolved', 8],
  ['Faded crossing near school', 'The pedestrian crossing paint has worn off outside the school.', 'safety', 'Block E', 0.006, 0.013, 12, 'progress', 16],
  ['Lamp flickering all night', 'One lamp flickers all night.', 'lighting', 'Block K', 0.013, -0.018, 13, 'resolved', 2],
  ['Construction rubble on pavement', 'Waste from construction covers the pavement.', 'waste', 'Block F', -0.014, -0.007, 13.5, 'pending', 5],
  ['Leaking valve chamber', 'A valve chamber has a slow leak of clean water.', 'water', 'Block G', 0.014, -0.008, 2.5, 'pending', 3],
]

const STEPS: IssueStatus[] = ['pending', 'review', 'progress', 'resolved']
const NOTES: Record<IssueStatus, string> = {
  pending: 'Report received',
  review: 'Checked by a reviewer',
  progress: 'Sent to the field team',
  resolved: 'Marked as fixed',
}

export function seedIssues(now = Date.now()): Issue[] {
  return rows.map(([title, description, category, block, dLat, dLng, daysAgo, status, reports], i) => {
    const created = now - daysAgo * 86_400_000
    const reached = STEPS.indexOf(status)
    return {
      id: `CP-${1001 + i}`,
      title,
      description,
      category,
      place: `Demo ${block}`,
      lat: MAP_CENTER[0] + dLat,
      lng: MAP_CENTER[1] + dLng,
      createdAt: new Date(created).toISOString(),
      status,
      reports,
      classification: classifyByRules(title, description, category),
      history: STEPS.slice(0, reached + 1).map((s, n) => ({
        status: s,
        at: new Date(created + ((now - created) * n) / (reached + 1)).toISOString(),
        note: NOTES[s],
      })),
    }
  })
}
