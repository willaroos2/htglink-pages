// Shows hover, focus and pressed states without a pointer.
//
// It copies the app's own stylesheet and rewrites each `:hover`, `:focus`,
// `:focus-visible`, `:focus-within` and `:active` so the same rule also matches
// inside an element with `data-force="hover"`, `"focus"` or `"pressed"`.
// The app's CSS isn't changed and nothing is copied by hand: if a component's
// hover style changes, the forced version changes with it.

export type ForcedState = 'hover' | 'focus' | 'pressed'

const force = (state: ForcedState) => `:is([data-force~="${state}"], [data-force~="${state}"] *)`

export function rewriteStates(css: string): string {
  return css
    .replace(/:focus-visible(?![-\w])/g, force('focus'))
    .replace(/:focus-within(?![-\w])/g, force('focus'))
    .replace(/:focus(?![-\w])/g, force('focus'))
    .replace(/(?<!\(hover\s?):hover(?![-\w])/g, force('hover'))
    .replace(/:active(?![-\w])/g, force('pressed'))
}

async function appCss(): Promise<string> {
  const inline = [...document.querySelectorAll('style:not(#forced-states)')].map((s) => s.textContent ?? '')
  const linked = await Promise.all(
    [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].map((l) =>
      fetch(l.href).then((r) => (r.ok ? r.text() : '')),
    ),
  )
  return [...inline, ...linked].join('\n')
}

export const STYLES_CHANGED = 'style-guide:styles-changed'

/** Adds (or refreshes) the forced-state copy of the stylesheet. */
export async function installForcedStates() {
  const css = rewriteStates(await appCss())
  let el = document.getElementById('forced-states')
  if (!el) {
    el = document.createElement('style')
    el.id = 'forced-states'
    document.head.appendChild(el)
  }
  el.textContent = css
  window.dispatchEvent(new Event(STYLES_CHANGED))
}
