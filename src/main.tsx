import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Figtree (SIL Open Font License, lihat src/fonts/OFL.txt)
import './fonts/figtree.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
