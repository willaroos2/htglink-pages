// Turns any CSS colour the browser understands into sRGB, so the guide can show
// hex values and WCAG contrast ratios for the live stylesheet.

export type Rgba = [number, number, number, number]

let context: CanvasRenderingContext2D | null = null

function canvas(): CanvasRenderingContext2D {
  if (!context) {
    const el = document.createElement('canvas')
    el.width = el.height = 1
    context = el.getContext('2d', { willReadFrequently: true })!
  }
  return context
}

/** The computed colour of a CSS custom property, e.g. `primary`, as the browser resolves it. */
export function resolveToken(name: string, scope: Element = document.body): string {
  const probe = document.createElement('span')
  probe.style.color = `var(--${name})`
  scope.appendChild(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

/** sRGB channels 0–255 and alpha 0–1. Out-of-gamut colours are clipped, as on screen. */
export function toRgba(color: string): Rgba {
  const ctx = canvas()
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}

export function toHex([r, g, b, a]: Rgba): string {
  const hex = [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
  return `#${hex}${a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : ''}`.toUpperCase()
}

/** A translucent colour as it appears over an opaque one. */
function over([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1]
}

function luminance([r, g, b]: Rgba): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** WCAG 2 contrast ratio of a foreground colour on a background colour (1 to 21). */
export function contrastRatio(foreground: Rgba, background: Rgba): number {
  const fg = luminance(over(foreground, background))
  const bg = luminance(background)
  return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)
}
