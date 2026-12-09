import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// ?capture=1 → modo usado pelo script `npm run frames` para gerar a sequência de imagens do tour (mobile)
const capture = new URLSearchParams(location.search).has('capture')
const Capture = lazy(() => import('./three/Capture'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {capture ? <Suspense fallback={null}><Capture /></Suspense> : <App />}
  </StrictMode>,
)
