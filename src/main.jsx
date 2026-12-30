import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { drafts } from './lib.jsx'

const start = (saved) => {
  if (saved?.drafts) Object.assign(drafts, saved.drafts)
  createRoot(document.getElementById('root')).render(<App />)
}

// When hosted as a Claude artifact, half-typed forms survive a page update. Elsewhere this is skipped.
const hot = window.claude?.hot
hot?.snapshot?.(() => ({ drafts }))
if (hot?.ready) hot.ready(start)
else start(hot?.data)
