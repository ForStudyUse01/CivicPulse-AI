/** Colours the city shaders use, in the order of the uC[] uniform. */
const hex = (...colours: string[]) =>
  new Float32Array(colours.flatMap((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)))

// background, roof, front face, side face, edge, accent, second traffic colour, road, water, window, window 2
export const palettes = {
  light: hex('#fbf7ee', '#fffdf7', '#f1dfc2', '#cfae85', '#6c4a36', '#2447d6', '#e0621a', '#eee3cd', '#a5d5d6', '#0b7a72', '#c2410c'),
  dark: hex('#050914', '#182345', '#10172f', '#0a0f1f', '#3b64ff', '#3de8e0', '#ffa857', '#0e1833', '#050f29', '#b8d1ff', '#3de8e0'),
}

export const currentPalette = () => palettes[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light']
