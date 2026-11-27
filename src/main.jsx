import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/accessibility.css'
import './styles/components.css'
import './styles/pages/home.css'
import './styles/pages/shopping-list.css'
import './styles/pages/recipe-details.css'
import App from './App.jsx'
import { AccessibilityProvider } from './context/AccessibilityContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AccessibilityProvider>
      <App/>
    </AccessibilityProvider>
  </StrictMode>,
)
