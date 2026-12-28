import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!
// The built page is prerendered as the home page, so only the home page can hydrate it.
if (root.firstElementChild && !location.hash.startsWith('#/')) hydrateRoot(root, <App />)
else {
  root.textContent = ''
  delete document.documentElement.dataset.route
  createRoot(root).render(<App />)
}
