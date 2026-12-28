export type ReportDraft = { title: string; description: string; category: string; place: string; point: [number, number] | null }
export type ReportErrors = Partial<Record<keyof ReportDraft, string>>

export function validateReport(d: ReportDraft): ReportErrors {
  const errors: ReportErrors = {}
  if (d.title.trim().length < 6) errors.title = 'Give a title of at least 6 characters.'
  if (d.description.trim().length < 20) errors.description = 'Describe the problem in at least 20 characters.'
  if (!d.category) errors.category = 'Pick the closest category.'
  if (!d.point) errors.point = 'Drop a pin on the map, or use the map centre.'
  if (d.place.trim().length < 3) errors.place = 'Name a street or landmark.'
  return errors
}
