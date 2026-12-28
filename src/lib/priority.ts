export type Report = {
  id: string
  title: string
  severity: 1 | 2 | 3 | 4 | 5
  affected: number
  ageDays: number
  /** Near a school, hospital, care home or other place where people are more exposed. */
  vulnerable: boolean
}

/** Higher score means act sooner. */
export function priorityScore(r: Report, protectVulnerable: boolean): number {
  // TODO(team): this function is CivicPulse's values in code. Tune the weights to what you believe.
  // log2 is deliberate: 200 complaints should not count 100x more than 2, or loud areas always win.
  const reach = Math.log2(1 + r.affected) * 5
  const waiting = Math.min(r.ageDays, 30)
  const exposure = protectVulnerable && r.vulnerable ? 25 : 0
  return Math.round(r.severity * 20 + reach + waiting + exposure)
}
