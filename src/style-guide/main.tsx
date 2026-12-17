import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// The prototype's own stylesheet: the style guide has no CSS of its own.
import '@/index.css'
import { TooltipProvider } from '@/components/ui/tooltip'
import { installForcedStates } from './forced-states'
import { FrameView, StyleGuide } from './style-guide'

const params = new URLSearchParams(location.search)
const frame = params.get('frame')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>{frame ? <FrameView id={frame} open={params.has('open')} /> : <StyleGuide />}</TooltipProvider>
  </StrictMode>,
)

void installForcedStates()
// Keep the forced states and measured values in step when the stylesheet changes in dev.
import.meta.hot?.on('vite:afterUpdate', () => void installForcedStates())
