import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
/* Self-hosted, so the type never depends on a visitor reaching Google Fonts. */
import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './styles/index.css'
import './styles/components.css'
import './styles/effects.css'

const container = document.getElementById('root')
if (!container) throw new Error('Root element #root is missing from index.html')

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
