// Hand-written WebGL2: one instanced draw for the buildings, one quad for the ground.
import { buildCity } from './layout'
import { currentPalette } from './palette'
import { boxFragment, boxVertex, groundFragment, groundVertex } from './shaders'

export type City = {
  setScroll(p: number): void
  destroy(): void
}

type Vec3 = [number, number, number]
type Options = { still: boolean; labels: HTMLElement[] }

// Points in the city that the floating labels stick to.
const ANCHORS: Vec3[] = [
  [15, 2.5, -2], // Transit
  [17, 1, 15.5], // Water
  [2, 15.4, 2], // Energy (landmark)
  [10, 4, -10], // Street safety
]

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: Vec3): Vec3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function viewProjection(eye: Vec3, target: Vec3, aspect: number, fov: number, shiftX: number, shiftY: number) {
  const z = unit(sub(eye, target))
  const x = unit(cross([0, 1, 0], z))
  const y = cross(z, x)
  const f = 1 / Math.tan(fov / 2)
  const near = 1
  const far = 300
  const view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]
  const proj = [f / aspect, 0, 0, 0, 0, f, 0, 0, -shiftX, -shiftY, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]
  const out = new Float32Array(16)
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 4; k++) out[c * 4 + r] += proj[k * 4 + r] * view[c * 4 + k]
  return out
}

/** Unit cube (x,z centred, y from 0 to 1) without its bottom face: position + normal. */
function cubeMesh() {
  const faces: [Vec3, Vec3, Vec3][] = [
    // normal, u, v
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ]
  const data: number[] = []
  for (const [n, u, v] of faces)
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      const p = [0, 1, 2].map((i) => (n[i] + u[i] * a + v[i] * b) / 2)
      data.push(p[0], p[1] + 0.5, p[2], ...n)
    }
  return new Float32Array(data)
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(p, shader)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('City shader failed to link', gl.getProgramInfoLog(p))
    return null
  }
  const uniforms = Object.fromEntries(['uVP', 'uT', 'uEye', 'uPointer', 'uFog', 'uMap', 'uC'].map((n) => [n, gl.getUniformLocation(p, n)]))
  return { p, uniforms }
}

/** Returns null when WebGL2 is unavailable, so the CSS skyline underneath stays visible. */
export function createCity(canvas: HTMLCanvasElement, { still, labels }: Options): City | null {
  const options: WebGLContextAttributes = { antialias: true, powerPreference: 'low-power' }
  let gl = canvas.getContext('webgl2', { ...options, failIfMajorPerformanceCaveat: true })
  if (!gl) {
    // no real GPU: animating would stall the page, so draw one finished frame instead
    gl = canvas.getContext('webgl2', options)
    still = true
  }
  if (!gl) return null
  const boxes = program(gl, boxVertex, boxFragment)
  const ground = program(gl, groundVertex, groundFragment)
  if (!boxes || !ground) return null

  const small = matchMedia('(max-width: 760px)').matches
  const blocks = small ? 16 : 24
  const fog = blocks * 2.15
  const city = buildCity(blocks)
  const count = city.length / 7

  const buffer = (data: Float32Array) => {
    const b = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    return b
  }
  const attribute = (location: number, size: number, stride: number, offset: number, divisor = 0) => {
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset)
    gl.vertexAttribDivisor(location, divisor)
  }

  const boxVao = gl.createVertexArray()!
  gl.bindVertexArray(boxVao)
  buffer(cubeMesh())
  attribute(0, 3, 24, 0)
  attribute(1, 3, 24, 12)
  buffer(city)
  attribute(2, 4, 28, 0, 1)
  attribute(3, 3, 28, 16, 1)

  const groundVao = gl.createVertexArray()!
  gl.bindVertexArray(groundVao)
  buffer(new Float32Array([-1, 0, -1, 1, 0, 1, 1, 0, -1, -1, 0, -1, -1, 0, 1, 1, 0, 1]))
  attribute(0, 3, 12, 0)

  gl.enable(gl.DEPTH_TEST)
  let palette = currentPalette()

  let scroll = 0
  let time = still ? 9 : -0.7 // negative: wait for the loader before growing
  let last = 0
  let frame = 0
  let visible = false
  let width = 1
  let height = 1
  const pointer = { x: 0, y: 0, ground: [999, 999] as [number, number] }
  let lookX = 0
  let lookY = 0
  let camera: { eye: Vec3; target: Vec3; fov: number; shift: [number, number] }

  const draw = () => {
    const wide = width / height > 1
    const s = scroll * scroll * (3 - 2 * scroll)
    const yaw = 0.72 + Math.sin(time * 0.06) * 0.1 + lookX * 0.14 + s * 0.55
    const pitch = lerp(0.46, 1.38, s) - lookY * 0.04
    const dist = lerp(wide ? 52 : 70, wide ? 66 : 92, s)
    const target: Vec3 = [0, lerp(3.2, 0, s), 0]
    const eye: Vec3 = [
      target[0] + dist * Math.cos(pitch) * Math.sin(yaw),
      target[1] + dist * Math.sin(pitch),
      target[2] + dist * Math.cos(pitch) * Math.cos(yaw),
    ]
    const fov = 0.62
    // keep the city clear of the headline: right of it on wide screens, above it on tall ones
    const shift: [number, number] = wide ? [lerp(0.34, 0.26, s), lerp(-0.14, 0, s)] : [0, lerp(0.3, 0.16, s)]
    camera = { eye, target, fov, shift }
    const vp = viewProjection(eye, target, width / height, fov, ...shift)

    gl.clearColor(palette[0], palette[1], palette[2], 1)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    for (const [prog, vao] of [[ground, groundVao], [boxes, boxVao]] as const) {
      gl.useProgram(prog.p)
      gl.bindVertexArray(vao)
      gl.uniformMatrix4fv(prog.uniforms.uVP, false, vp)
      gl.uniform1f(prog.uniforms.uT, Math.max(0, time))
      gl.uniform3fv(prog.uniforms.uEye, eye)
      gl.uniform2fv(prog.uniforms.uPointer, pointer.ground)
      gl.uniform1f(prog.uniforms.uFog, fog)
      gl.uniform1f(prog.uniforms.uMap, s)
      gl.uniform3fv(prog.uniforms.uC, palette)
      if (prog === boxes) gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, count)
      else gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const cssW = canvas.clientWidth
    const cssH = canvas.clientHeight
    labels.forEach((el, i) => {
      const [x, y, z] = ANCHORS[i]
      const w = vp[3] * x + vp[7] * y + vp[11] * z + vp[15]
      const sx = ((vp[0] * x + vp[4] * y + vp[8] * z + vp[12]) / w + 1) * 0.5 * cssW
      const sy = (1 - (vp[1] * x + vp[5] * y + vp[9] * z + vp[13]) / w) * 0.5 * cssH
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`
      const overHeadline = scroll < 0.3 && (wide ? sx < cssW * 0.52 && sy > cssH * 0.3 : sy > cssH * 0.45)
      el.toggleAttribute('data-on', time > 2.4 && w > 0 && !overHeadline && sx > 8 && sx < cssW - 110 && sy > 150 && sy < cssH - 8)
    })
  }

  // Where the pointer's ray meets the ground, so the city lights up under the cursor.
  const aimPointer = () => {
    if (!camera) return
    const forward = unit(sub(camera.target, camera.eye))
    const right = unit(cross(forward, [0, 1, 0]))
    const up = cross(right, forward)
    const t = Math.tan(camera.fov / 2)
    const nx = (pointer.x - camera.shift[0]) * t * (width / height)
    const ny = (pointer.y - camera.shift[1]) * t
    const ray: Vec3 = [0, 1, 2].map((i) => forward[i] + right[i] * nx + up[i] * ny) as Vec3
    const k = -camera.eye[1] / ray[1]
    pointer.ground = k > 0 ? [camera.eye[0] + ray[0] * k, camera.eye[2] + ray[2] * k] : [999, 999]
  }

  const tick = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.25) : 0
    last = now
    time += dt
    lookX += (pointer.x - lookX) * Math.min(1, dt * 3)
    lookY += (pointer.y - lookY) * Math.min(1, dt * 3)
    draw()
    aimPointer()
    frame = requestAnimationFrame(tick)
  }
  const run = () => {
    cancelAnimationFrame(frame)
    last = 0
    if (still) draw()
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
  }

  const resize = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, small ? 1.25 : 1.6)
    width = canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
    height = canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
    gl.viewport(0, 0, width, height)
    draw()
  })
  resize.observe(canvas)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run() })
  io.observe(canvas)
  const theme = new MutationObserver(() => { palette = currentPalette(); draw() })
  theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = canvas.getBoundingClientRect()
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1
    pointer.y = 1 - ((e.clientY - r.top) / r.height) * 2
  }
  if (!still) addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('visibilitychange', run)

  return {
    setScroll(p) {
      scroll = p
      if (still) draw()
    },
    destroy() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      io.disconnect()
      theme.disconnect()
      removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', run)
    },
  }
}
