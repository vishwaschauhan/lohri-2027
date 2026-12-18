import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App, type PageName } from './App'

export function render(page: PageName) {
  return renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}
