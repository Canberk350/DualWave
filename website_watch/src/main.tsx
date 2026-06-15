import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'
import { AppContextProvider } from './context/AppContext.js'

const container = document.getElementById('root') as HTMLElement

createRoot(container).render(
  <StrictMode>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </StrictMode>,
)
