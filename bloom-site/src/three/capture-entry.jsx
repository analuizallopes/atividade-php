import { createRoot } from 'react-dom/client'
import Capture from './Capture'

// Página usada só pelo script `npm run frames` (não faz parte do site publicado).
createRoot(document.getElementById('root')).render(<Capture />)
