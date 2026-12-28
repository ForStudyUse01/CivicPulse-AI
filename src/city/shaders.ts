const head = `#version 300 es
precision highp float;
`

const common = `
uniform float uT;
uniform vec3 uEye;
uniform vec2 uPointer;
uniform float uFog;
uniform vec3 uC[11]; // see palette.ts
#define BG uC[0]
#define ROOF uC[1]
#define FRONT uC[2]
#define SIDE uC[3]
#define EDGE uC[4]
#define ACCENT uC[5]
#define ACCENT2 uC[6]
#define ROAD uC[7]
#define WATER uC[8]
#define WINDOW uC[9]
#define WINDOW2 uC[10]
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float wave(vec2 p){ float r = mod(uT * 7., 62.); return exp(-pow((length(p) - r) * .5, 2.)) * (1. - r / 62.); }
float near(vec2 p){ return exp(-pow(length(p - uPointer) * .3, 2.)); }
float fogOf(vec2 p){ return smoothstep(uFog * .42, uFog, length(p)); }
`

export const boxVertex = `${head}
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec4 aRect;
layout(location=3) in vec3 aTall;
uniform mat4 uVP;
uniform float uT;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out vec3 vSize;
out float vSeed;
void main(){
  // the city grows outward from the centre
  float g = clamp((uT - length(aRect.xy) * .05 - aTall.z * .35) / 1.2, 0., 1.);
  g = 1. - pow(1. - g, 4.);
  vec3 size = vec3(aRect.z, aTall.y * g, aRect.w);
  vec3 world = vec3(aRect.x, aTall.x * g, aRect.y) + aPos * size;
  vWorld = world; vNormal = aNormal; vLocal = aPos * size; vSize = size; vSeed = aTall.z;
  gl_Position = uVP * vec4(world, 1.);
}`

export const boxFragment = `${head}${common}
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in vec3 vSize;
in float vSeed;
out vec4 o;
void main(){
  bool top = abs(vNormal.y) > .5;
  bool side = abs(vNormal.x) > .5;
  vec2 f = top ? vLocal.xz + vSize.xz * .5 : vec2((side ? vLocal.z + vSize.z * .5 : vLocal.x + vSize.x * .5), vLocal.y);
  vec2 s = top ? vSize.xz : vec2(side ? vSize.z : vSize.x, vSize.y);
  vec2 e = min(f, s - f);
  vec2 aa = fwidth(f) * 1.3;
  float edge = 1. - min(smoothstep(0., aa.x, e.x), smoothstep(0., aa.y, e.y));

  vec3 col = top ? ROOF : (side ? SIDE : FRONT);
  if (!top) {
    col = mix(BG, col, .55 + .45 * smoothstep(0., 4., vWorld.y)); // faces fade towards the ground
    vec2 g = f / vec2(.27,.34);
    vec2 id = floor(g);
    vec2 c = fract(g);
    float lit = step(.84, hash(id + vSeed * 91. + vNormal.xz * 7.));
    float win = step(.25, c.x) * step(c.x, .75) * step(.3, c.y) * step(c.y, .72);
    float far = 1. - smoothstep(.3, .9, max(fwidth(g.x), fwidth(g.y)));
    col = mix(col, mix(WINDOW, WINDOW2, step(.62, hash(id.yx + vSeed))), win * lit * far * .75);
  }
  float w = wave(vWorld.xz);
  float n = near(vWorld.xz);
  float glow = clamp(w * 1.6 + n, 0., 1.);
  col = mix(col, ACCENT, w * .16 + n * .18);
  col = mix(col, mix(EDGE, ACCENT, glow), edge * clamp(.55 + glow * .45, 0., 1.));
  o = vec4(mix(col, BG, fogOf(vWorld.xz)), 1.);
}`

export const groundVertex = `${head}
layout(location=0) in vec3 aPos;
uniform mat4 uVP;
uniform float uFog;
out vec3 vWorld;
void main(){
  vWorld = vec3(aPos.x, 0., aPos.z) * uFog * 2.4;
  gl_Position = uVP * vec4(vWorld, 1.);
}`

export const groundFragment = `${head}${common}
uniform float uMap;
in vec3 vWorld;
out vec4 o;

// one direction of traffic: across = distance from the road's centre line, along = position down it
float traffic(float across, float along, float id){
  float side = sign(across);
  float lane = 1. - smoothstep(.03, .09, abs(abs(across) - .22));
  float seed = hash(vec2(id, side));
  float t = fract(along * side * .06 - uT * (.09 + seed * .12) + seed * 7.);
  return lane * smoothstep(.72, 1., t) * step(.25, seed);
}

void main(){
  vec2 p = vWorld.xz;
  vec2 m = mod(p + 2., 4.) - 2.;          // signed distance to the nearest road centre
  vec2 id = floor((p + 2.) / 4.);
  float river = abs(p.y - (p.x * .35 + 10. + 3. * sin(p.x * .15))) - 3.4;
  float water = 1. - smoothstep(0., .15, river);
  float bridge = step(mod(id.x, 3.), .5);

  vec3 col = BG;
  vec2 aw = fwidth(p) * 1.2;
  float onX = (1. - step(.6, abs(m.x))) * (1. - water * (1. - bridge));
  float onZ = (1. - step(.6, abs(m.y))) * (1. - water);
  col = mix(col, ROAD, max(onX, onZ));
  float kerbX = (1. - smoothstep(0., aw.x, abs(abs(m.x) - .6))) * (1. - water * (1. - bridge));
  float kerbZ = (1. - smoothstep(0., aw.y, abs(abs(m.y) - .6))) * (1. - water);
  col = mix(col, EDGE, max(kerbX, kerbZ) * (.3 + uMap * .16));

  // parks and survey dots
  vec2 dot_ = fract(p * 1.6) - .5;
  col = mix(col, EDGE, (1. - smoothstep(.04, .09, length(dot_))) * .18 * (1. - max(onX, onZ)) * (1. - water));

  float ripple = smoothstep(.86, 1., sin(p.y * 4. + sin(p.x * .7 + uT) * 2.));
  float wet = water * (1. - bridge * step(abs(m.x), .6));
  col = mix(col, mix(WATER, EDGE, ripple * .22), wet);
  col = mix(col, EDGE, (1. - smoothstep(0., .18, abs(river))) * .55);

  col = mix(col, mix(ACCENT2, ACCENT, step(0., m.x)), min(1., traffic(m.x, p.y, id.x) * onX * 1.35));
  col = mix(col, mix(ACCENT2, ACCENT, step(0., m.y)), min(1., traffic(m.y, p.x, id.y + 50.) * onZ * 1.35));

  col = mix(col, ACCENT, clamp(wave(p) * .45 + near(p) * .18, 0., 1.));
  o = vec4(mix(col, BG, fogOf(p)), 1.);
}`
