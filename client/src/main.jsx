import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {import.meta.env.PROD && <aside style={{background: '#281b35', color: 'white', textAlign: 'center', padding: 8, position: 'relative', zIndex: 9999}}>Demonstração do COTEMIG · Use apenas dados fictícios. Os cadastros são temporários.</aside>}
    <App />
  </StrictMode>,
)
