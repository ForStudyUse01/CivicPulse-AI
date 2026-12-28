/** Deterministic city plan: the same city on every visit. */
export const BLOCK = 4
export const riverCentre = (x: number) => x * 0.35 + 10 + 3 * Math.sin(x * 0.15)

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Returns 7 floats per box: x, z, width, depth, base height, height, seed. */
export function buildCity(blocks: number): Float32Array {
  const rand = mulberry32(7)
  const out: number[] = []
  const box = (x: number, z: number, w: number, d: number, y: number, h: number) => out.push(x, z, w, d, y, h, rand())
  const half = blocks / 2

  for (let i = -half; i < half; i++) {
    for (let j = -half; j < half; j++) {
      const cx = i * BLOCK + 2
      const cz = j * BLOCK + 2
      if (Math.abs(cz - riverCentre(cx)) < 4.2) continue // river
      if (i === 0 && j === 0) {
        // the landmark: three setbacks
        box(cx, cz, 2.4, 2.4, 0, 5)
        box(cx, cz, 1.7, 1.7, 5, 4.5)
        box(cx, cz, 0.9, 0.9, 9.5, 3.5)
        box(cx, cz, 0.12, 0.12, 13, 2.2)
        continue
      }
      if (rand() < 0.08) continue // park
      const central = Math.max(0, 1 - Math.hypot(cx, cz) / (blocks * 2.4))
      const lots = rand() < 0.3 ? 1 : rand() < 0.5 ? 2 : 4
      for (let k = 0; k < lots; k++) {
        const w = lots === 4 ? 1.2 : 2.6
        const d = lots === 1 ? 2.6 : 1.2
        const x = lots === 4 ? cx + (k % 2 ? 0.7 : -0.7) : cx
        const z = lots === 1 ? cz : cz + ((lots === 4 ? k < 2 : k === 0) ? -0.7 : 0.7)
        const h = 0.35 + rand() ** 2 * 1.6 + central ** 2 * rand() * 8
        box(x, z, w, d, 0, h)
        if (h > 4 && rand() < 0.5) box(x, z, w * 0.6, d * 0.6, h, h * 0.3)
      }
    }
  }
  return new Float32Array(out)
}
