import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, type PageName } from './App'

const root = document.getElementById('root')!
const page = (root.dataset.page as PageName) ?? 'home'
const tree = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)
// Pages are prerendered at build time; hydrate when markup exists, render in dev.
if (root.hasChildNodes()) hydrateRoot(root, tree)
else createRoot(root).render(tree)
